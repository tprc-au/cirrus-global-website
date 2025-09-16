import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search } from "lucide-react";

interface JobSearchProps {
  onSearch: (filters: {
    position: string;
    industry: string;
    country: string;
  }) => void;
}

export function JobSearch({ onSearch }: JobSearchProps) {
  const { t } = useTranslation();
  const [position, setPosition] = useState("");
  const [industry, setIndustry] = useState("");
  const [country, setCountry] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ 
      position, 
      industry: industry === "all" ? "" : industry, 
      country: country === "all" ? "" : country 
    });
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-2xl">
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('search.position')}
          </label>
          <Input
            type="text"
            placeholder="Enter job title"
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            className="focus:ring-2 focus:ring-cirrus-blue focus:border-transparent"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('search.industry')}
          </label>
          <Select value={industry} onValueChange={setIndustry}>
            <SelectTrigger className="focus:ring-2 focus:ring-cirrus-blue focus:border-transparent">
              <SelectValue placeholder={t('search.allIndustries')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t('search.allIndustries')}</SelectItem>
              <SelectItem value="hospitality">Hospitality</SelectItem>
              <SelectItem value="mechanical">Mechanical & Automotive</SelectItem>
              <SelectItem value="professional">Professional</SelectItem>
              <SelectItem value="trades">Trades</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('search.location')}
          </label>
          <Select value={country} onValueChange={setCountry}>
            <SelectTrigger className="focus:ring-2 focus:ring-cirrus-blue focus:border-transparent">
              <SelectValue placeholder={t('search.allCountries')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t('search.allCountries')}</SelectItem>
              <SelectItem value="australia">Australia</SelectItem>
              <SelectItem value="new-zealand">New Zealand</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex items-end">
          <Button 
            type="submit" 
            className="w-full bg-cirrus-blue hover:bg-cirrus-dark-blue"
          >
            <Search className="mr-2 h-4 w-4" />
            {t('search.searchJobs')}
          </Button>
        </div>
      </form>
    </div>
  );
}
