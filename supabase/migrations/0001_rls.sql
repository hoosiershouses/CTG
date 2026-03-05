-- Trigger to update updated_at column
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
   NEW.updated_at = NOW();
   RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_profiles_modtime BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_schools_modtime BEFORE UPDATE ON public.schools FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_companies_modtime BEFORE UPDATE ON public.companies FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_properties_modtime BEFORE UPDATE ON public.properties FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_units_modtime BEFORE UPDATE ON public.units FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_listings_modtime BEFORE UPDATE ON public.listings FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_leads_modtime BEFORE UPDATE ON public.leads FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_reviews_modtime BEFORE UPDATE ON public.reviews FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

-- User Profiles RLS
CREATE POLICY "Public profiles are viewable by everyone" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Schools RLS
CREATE POLICY "Schools are viewable by everyone" ON public.schools FOR SELECT USING (true);
CREATE POLICY "Only GLOBAL_ADMIN can insert/update schools" ON public.schools FOR ALL USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'GLOBAL_ADMIN')
);

-- Companies RLS
CREATE POLICY "Companies are viewable by everyone" ON public.companies FOR SELECT USING (true);
CREATE POLICY "Company Admins can update their company" ON public.companies FOR UPDATE USING (
  EXISTS (SELECT 1 FROM public.company_members WHERE company_id = companies.id AND user_id = auth.uid() AND role IN ('COMPANY_ADMIN', 'GLOBAL_ADMIN'))
);
CREATE POLICY "Global Admins can insert companies" ON public.companies FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'GLOBAL_ADMIN')
);

-- Company Members RLS
CREATE POLICY "Company members can view their own company's members" ON public.company_members FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.company_members cm WHERE cm.company_id = company_members.company_id AND cm.user_id = auth.uid()) OR
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'GLOBAL_ADMIN')
);
CREATE POLICY "Company Admins can manage their company's members" ON public.company_members FOR ALL USING (
  EXISTS (SELECT 1 FROM public.company_members cm WHERE cm.company_id = company_members.company_id AND cm.user_id = auth.uid() AND cm.role = 'COMPANY_ADMIN') OR
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'GLOBAL_ADMIN')
);

-- Properties RLS
CREATE POLICY "Properties are viewable by everyone" ON public.properties FOR SELECT USING (true);
CREATE POLICY "Company staff can manage their properties" ON public.properties FOR ALL USING (
  EXISTS (SELECT 1 FROM public.company_members cm WHERE cm.company_id = properties.company_id AND cm.user_id = auth.uid()) OR
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'GLOBAL_ADMIN')
);

-- Units RLS
CREATE POLICY "Units are viewable by everyone" ON public.units FOR SELECT USING (true);
CREATE POLICY "Company staff can manage their properties' units" ON public.units FOR ALL USING (
  EXISTS (
    SELECT 1 FROM public.properties p 
    JOIN public.company_members cm ON p.company_id = cm.company_id 
    WHERE p.id = units.property_id AND cm.user_id = auth.uid()
  ) OR
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'GLOBAL_ADMIN')
);

-- Listings RLS
CREATE POLICY "Published listings are viewable by everyone" ON public.listings FOR SELECT USING (status = 'PUBLISHED' OR status = 'LEASED');
CREATE POLICY "Company staff can view and manage their units' listings" ON public.listings FOR ALL USING (
  EXISTS (
    SELECT 1 FROM public.units u
    JOIN public.properties p ON u.property_id = p.id
    JOIN public.company_members cm ON p.company_id = cm.company_id 
    WHERE u.id = listings.unit_id AND cm.user_id = auth.uid()
  ) OR
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'GLOBAL_ADMIN')
);

-- Leads RLS
CREATE POLICY "Anyone can insert a lead" ON public.leads FOR INSERT WITH CHECK (true);
CREATE POLICY "Company staff can view/manage leads for their listings" ON public.leads FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM public.listings l
    JOIN public.units u ON l.unit_id = u.id
    JOIN public.properties p ON u.property_id = p.id
    JOIN public.company_members cm ON p.company_id = cm.company_id 
    WHERE l.id = leads.listing_id AND cm.user_id = auth.uid()
  ) OR
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'GLOBAL_ADMIN')
);
CREATE POLICY "Company staff can update leads for their listings" ON public.leads FOR UPDATE USING (
  EXISTS (
    SELECT 1 FROM public.listings l
    JOIN public.units u ON l.unit_id = u.id
    JOIN public.properties p ON u.property_id = p.id
    JOIN public.company_members cm ON p.company_id = cm.company_id 
    WHERE l.id = leads.listing_id AND cm.user_id = auth.uid()
  ) OR
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'GLOBAL_ADMIN')
);

-- Reviews RLS
CREATE POLICY "Approved reviews are viewable by everyone" ON public.reviews FOR SELECT USING (status = 'APPROVED');
CREATE POLICY "Users can insert reviews" ON public.reviews FOR INSERT WITH CHECK (auth.uid() = author_id);
-- Company staff can view pending/rejected reviews for their company or properties
CREATE POLICY "Company staff can view their reviews regardless of status" ON public.reviews FOR SELECT USING (
  (target_type = 'COMPANY' AND EXISTS (SELECT 1 FROM public.company_members cm WHERE cm.company_id = reviews.target_id AND cm.user_id = auth.uid()))
  OR
  (target_type = 'PROPERTY' AND EXISTS (
    SELECT 1 FROM public.properties p
    JOIN public.company_members cm ON p.company_id = cm.company_id
    WHERE p.id = reviews.target_id AND cm.user_id = auth.uid()
  ))
  OR
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'GLOBAL_ADMIN')
);
CREATE POLICY "Global Admins can manage all reviews" ON public.reviews FOR ALL USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'GLOBAL_ADMIN')
);
