import { useTranslation } from "react-i18next";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, DollarSign, Clock, Wrench, Utensils, HardHat } from "lucide-react";
import type { Job } from "@shared/schema";

interface JobCardProps {
  job: Job;
  onApply: (job: Job) => void;
}

const industryIcons = {
  mechanical: Wrench,
  hospitality: Utensils,
  trades: HardHat,
  professional: Clock,
};

export function JobCard({ job, onApply }: JobCardProps) {
  const { t } = useTranslation();
  const IconComponent = industryIcons[job.industry as keyof typeof industryIcons] || Clock;

  return (
    <Card className="card-hover transition-all duration-300 hover:shadow-lg">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="bg-cirrus-light-blue p-3 rounded-lg">
            <IconComponent className="text-cirrus-blue h-6 w-6" />
          </div>
          <div className="flex gap-2">
            {job.isFeatured && (
              <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                Featured
              </Badge>
            )}
            {job.isUrgent && (
              <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                Urgent
              </Badge>
            )}
            {new Date(job.createdAt || 0).getTime() > Date.now() - 7 * 24 * 60 * 60 * 1000 && (
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                New
              </Badge>
            )}
          </div>
        </div>
        
        <h3 className="text-xl font-semibold text-gray-800 mb-2">{job.title}</h3>
        <p className="text-gray-600 mb-4">{job.company} - {job.country}</p>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-gray-600">
            <MapPin className="w-4 h-4 mr-2" />
            <span>{job.location}</span>
          </div>
          {job.salaryRange && (
            <div className="flex items-center text-gray-600">
              <DollarSign className="w-4 h-4 mr-2" />
              <span>{job.salaryRange}</span>
            </div>
          )}
          <div className="flex items-center text-gray-600">
            <Clock className="w-4 h-4 mr-2" />
            <span>{job.jobType}</span>
          </div>
        </div>
        
        <Button 
          onClick={() => onApply(job)}
          className="w-full bg-cirrus-blue hover:bg-cirrus-dark-blue"
        >
          {t('jobs.applyNow')}
        </Button>
      </CardContent>
    </Card>
  );
}
