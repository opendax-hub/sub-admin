import { notification } from "antd";
import { getTemplateData } from "./getTemplateData";
import { AnnouncementSidebarKey } from "../../annoucement/pages/Article/constants";
import { mapTemplateNewListings } from "./mapTemplateNewListings";
import { mapTemplateDelistings } from "./mapTemplateDelistings";
import { DelistingContent, MaintenanceContent, NewListingContent } from "../../annoucement/pages/Article/types";
import { mapTemplateMaintenance } from "./mapTemplateMaintenance";

export const mapNewLisingTemplate = (category: AnnouncementSidebarKey, contentState: NewListingContent) => {
  const languages = ['en', 'ko', 'zh', 'ru', 'de', 'tr'];
  const templates = languages.map(lang => {
    const templateData = getTemplateData(category, lang);
    if (!templateData) {
      notification.error({ message: `Template data not found for language: ${lang}` });
      return null;
    }
    const template = mapTemplateNewListings(templateData.headline, templateData.body, contentState);
    return {
      body: template.body,
      description: '',
      headline: template.header,
      language: lang,
    };
  });
  return templates.filter(template => template !== null);
};

export const mapDelistingTemplate = (category: AnnouncementSidebarKey, contentState: DelistingContent) => {
  const languages = ['en', 'ko', 'zh', 'ru', 'de', 'tr'];
  const templates = languages.map(lang => {
    const templateData = getTemplateData(category, lang);
    if (!templateData) {
      notification.error({ message: `Template data not found for language: ${lang}` });
      return null;
    }
    const template = mapTemplateDelistings(templateData.headline, templateData.body, contentState);
    return {
      body: template.body,
      description: '',
      headline: template.header,
      language: lang,
    };
  });
  return templates.filter(template => template !== null);
};

export const mapMaintenanceTemplate = (category: AnnouncementSidebarKey, contentState: MaintenanceContent) => {
  const languages = ['en', 'ko', 'zh', 'ru', 'de', 'tr'];
  const templates = languages.map(lang => {
    const templateData = getTemplateData(category, lang);
    if (!templateData) {
      notification.error({ message: `Template data not found for language: ${lang}` });
      return null;
    }
    const formattedTemplate = mapTemplateMaintenance(templateData.headline, templateData.body, contentState);
    return {
      body: formattedTemplate.body,
      description: '',
      headline: formattedTemplate.header,
      language: lang,
    };
  });
  return templates.filter(template => template !== null);
};
