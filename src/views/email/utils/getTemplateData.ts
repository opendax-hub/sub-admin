import { AnnouncementSidebarKey, templateAnnouncement } from "../../annoucement/pages/Article/constants";

export const getTemplateData = (category: AnnouncementSidebarKey, language: string) => {
    return templateAnnouncement[category]?.find((t) => t.language === language);
};
  
