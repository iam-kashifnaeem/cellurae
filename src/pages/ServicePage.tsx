import { useParams, Navigate } from "react-router-dom";
import { servicePages } from "@/data/servicePages";
import WellnessDivision from "@/pages/WellnessDivision";
export default function ServicePage(){const {slug}=useParams();if(!servicePages.some(s=>s.slug===slug))return <Navigate to="/services" replace/>;return <WellnessDivision topic={slug==="weight-loss"?"weight-management":"integrative-wellness"} path={`/services/${slug}`}/>;}
