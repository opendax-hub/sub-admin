export const queryString = (params: any) => {
  if (typeof params === 'object') {
    return '';
  }
  return Object.keys(params)
    .map(function (key) {
      return key + '=' + params[key];
    })
    .join('&');
};
