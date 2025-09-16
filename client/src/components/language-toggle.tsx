import { useLanguage } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";

export function LanguageToggle() {
  const { currentLanguage, changeLanguage } = useLanguage();

  return (
    <div className="flex items-center bg-gray-100 rounded-lg p-1">
      <Button
        size="sm"
        variant={currentLanguage === 'en' ? 'default' : 'ghost'}
        className="px-3 py-1 text-sm"
        onClick={() => changeLanguage('en')}
      >
        EN
      </Button>
      <Button
        size="sm"
        variant={currentLanguage === 'tl' ? 'default' : 'ghost'}
        className="px-3 py-1 text-sm"
        onClick={() => changeLanguage('tl')}
      >
        TL
      </Button>
    </div>
  );
}
