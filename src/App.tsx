import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import ScrollToTop from "@/components/ScrollToTop";
import Index from "./pages/Index.tsx";
import About from "./pages/About.tsx";
import Contact from "./pages/Contact.tsx";
import Community from "./pages/Community.tsx";
import AdvancedWellness from "./pages/AdvancedWellness.tsx";
import WeightManagement from "./pages/WeightManagement.tsx";
import IntegrativeWellness from "./pages/IntegrativeWellness.tsx";
import LaboratoryServices from "./pages/LaboratoryServices.tsx";
import Booking from "./pages/Booking.tsx";
import Blog from "./pages/Blog.tsx";
import BlogPost from "./pages/BlogPost.tsx";
import Services from "./pages/Services.tsx";
import ServicePage from "./pages/ServicePage.tsx";
import Guides from "./pages/Guides.tsx";
import Resources from "./pages/Resources.tsx";
import GuideDetail from "./pages/GuideDetail.tsx";
import NotFound from "./pages/NotFound.tsx";
import Auth from "./pages/Auth.tsx";
import ResetPassword from "./pages/ResetPassword.tsx";
import Admin from "./pages/Admin.tsx";
import SignAgreement from "./pages/SignAgreement.tsx";
import Unsubscribe from "./pages/Unsubscribe.tsx";
import JoinCommunity from "./pages/JoinCommunity.tsx";
import CheckoutReturn from "./pages/CheckoutReturn.tsx";
import Ecosystem from "./pages/Ecosystem.tsx";
import Impact from "./pages/Impact.tsx";
import Partnerships from "./pages/Partnerships.tsx";
import Vision from "./pages/Vision.tsx";
import CollectionService from "./pages/CollectionService";
import BusinessSolutions from "./pages/BusinessSolutions";
import CollectionBooking from "./pages/CollectionBooking";
import GovernmentSolutions from "./pages/GovernmentSolutions";
import WellnessDivision from "./pages/WellnessDivision";
import ProcurementUpload from "./pages/ProcurementUpload";
import CollectionInformation from "./pages/CollectionInformation";
import ServiceCategoryPage from "./pages/ServiceCategoryPage";
import { collectionContent, audienceContent } from "@/data/collectionContent";

import { PaymentTestModeBanner } from "@/components/PaymentTestModeBanner";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <PaymentTestModeBanner />
        

        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/community" element={<Community />} />
          <Route path="/ecosystem" element={<Ecosystem />} />
          <Route path="/impact" element={<Impact />} />
          <Route path="/partnerships" element={<Partnerships />} />
          <Route path="/vision" element={<Vision />} />
          <Route path="/integrative-wellness" element={<WellnessDivision topic="integrative-wellness" path="/integrative-wellness" />} />
          <Route path="/laboratory-services" element={<CollectionService slug="lab-collection" />} />
          <Route path="/advanced-wellness" element={<AdvancedWellness />} />
          <Route path="/weight-management" element={<WellnessDivision topic="weight-management" path="/weight-management" />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogPost />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/drug-alcohol-testing" element={<ServiceCategoryPage id="drug-alcohol"/>}/>
          <Route path="/services/lab-mobile-services" element={<ServiceCategoryPage id="lab-mobile"/>}/>
          <Route path="/services/dna-testing" element={<ServiceCategoryPage id="dna"/>}/>
          <Route path="/services/fingerprinting-background-screening" element={<ServiceCategoryPage id="fingerprinting"/>}/>
          <Route path="/services/specialty-testing" element={<ServiceCategoryPage id="specialty"/>}/>
          <Route path="/services/specialty-collection" element={<Navigate to="/services/specialty-testing" replace/>}/>
          {collectionContent.filter(c => !["dna-testing","specialty-collection"].includes(c.slug)).map(c => <Route key={c.slug} path={`/services/${c.slug}`} element={<CollectionService slug={c.slug}/>} />)}
          {audienceContent.map(c => <Route key={c.path} path={c.path} element={<BusinessSolutions/>} />)}
          <Route path="/book" element={<CollectionBooking/>}/>
          <Route path="/procurement/upload" element={<ProcurementUpload/>}/>
          <Route path="/government" element={<GovernmentSolutions/>}/>
          <Route path="/wellness" element={<WellnessDivision/>}/>
          <Route path="/wellness/weight-management" element={<WellnessDivision topic="weight-management"/>}/>
          <Route path="/wellness/nutrition-lifestyle" element={<WellnessDivision topic="nutrition-lifestyle"/>}/>
          <Route path="/wellness/integrative-wellness" element={<WellnessDivision topic="integrative-wellness"/>}/>
          {["/resources/faq","/resources/preparation","/location","/privacy","/terms"].map(path=><Route key={path} path={path} element={<CollectionInformation/>}/>)}
          <Route path="/services/:slug" element={<ServicePage />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/guides" element={<Navigate to="/resources" replace />} />
          <Route path="/guides/:slug" element={<GuideDetail />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/sign-agreement/:token" element={<SignAgreement />} />
          <Route path="/unsubscribe" element={<Unsubscribe />} />
          <Route path="/join-community" element={<JoinCommunity />} />
          <Route path="/checkout/return" element={<CheckoutReturn />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
