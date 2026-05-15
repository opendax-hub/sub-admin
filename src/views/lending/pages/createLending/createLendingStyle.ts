import styled from 'styled-components';

const CreateLendingStyle = styled.div`
  .ant-picker-input,
  .ant-form-item-control-input-content textarea,
  .ant-select-selection-item,
  .ant-form-item-control-input-content input {
    color: #333;
    cursor: pointer;
  }
  .reward_space {
    display: flex;
    .ant-form-item {
      flex: 1;
    }
    .ant-form-item:first-child {
      margin-right: 8px;
    }
    .anticon-minus-circle {
      padding-top: 12px;
    }
  }
`;

export default CreateLendingStyle;
