import styled from 'styled-components';
export default styled.div`
  .sidebar-menu {
    background-color: inherit;
    color: #fff;
    border-right: 1px solid #64748b !important;
    .ant-menu-sub {
      background-color: inherit;
      color: #fff;
    }
  }
  .ant-menu-submenu-title {
    padding-left: 1em !important;

    svg {
      margin-right: 0.5em !important;
      color: #fff !important;
    }
  }
  path {
    stroke: #fff !important;
  }
  hr {
    background-color: #3b6ce2 !important;
  }

  span, svg {
    color: #fff;
  }
`;
