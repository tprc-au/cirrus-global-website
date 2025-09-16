import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterSignup() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [email, setEmail] = useState("");

  const newsletterMutation = useMutation({
    mutationFn: async (email: string) => {
      const response = await apiRequest('POST', '/api/newsletter', { email });
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Subscribed Successfully",
        description: "Thank you for subscribing to our newsletter!",
      });
      setEmail("");
    },
    onError: (error: any) => {
      toast({
        title: "Subscription Failed",
        description: error.message || "Failed to subscribe. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      newsletterMutation.mutate(email);
    }
  };

  return (
    <section className="py-16 bg-cirrus-blue">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">
          {t('newsletter.title')}
        </h2>
        <p className="text-xl text-blue-100 mb-8">
          {t('newsletter.subtitle')}
        </p>
        
        <form onSubmit={handleSubmit} className="max-w-md mx-auto flex">
          <Input
            type="email"
            placeholder={t('newsletter.placeholder')}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1 rounded-r-none border-0 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-cirrus-blue"
          />
          <Button
            type="submit"
            disabled={newsletterMutation.isPending}
            className="rounded-l-none bg-white text-cirrus-blue hover:bg-gray-50"
          >
            {newsletterMutation.isPending ? 'Subscribing...' : t('newsletter.subscribe')}
          </Button>
        </form>
      </div>
    </section>
  );
}
