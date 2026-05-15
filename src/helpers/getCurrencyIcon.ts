import { Currency } from "@/hooks/currencies/model";

export const getCurrencyIcon = (currencies: Currency[], currencyId: string) => {
    const currency = currencies.find((currency) => currency.id === currencyId);
    return currency?.icon_url;
};
