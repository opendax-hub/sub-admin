import { APP_BASE_URL } from './../../constants';
import { Link, LinkProps } from 'react-router-dom';

const AppLink = ({ to, ...rest }: LinkProps) => {
  const url = to.toString().startsWith('/');
  if (url) {
    return <Link to={`/${APP_BASE_URL}${to}`} {...rest} />;
  }
  return <Link to={`/${APP_BASE_URL}/${to}`} {...rest} />;
};

export default AppLink;
