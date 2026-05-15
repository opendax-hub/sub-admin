export const getDefaultProfitHostId = () => {
    const href = window.location.href;

    if (href.includes('financex')) {
        return 'ID621F5A5649'
    }

    if (href.includes('mecacex')) {
        return 'IDDCF1AD8842';
    }

    if (href.includes('bitgoget')) {
        return 'BGG736AE1FF54';
    }

    return '';
}
