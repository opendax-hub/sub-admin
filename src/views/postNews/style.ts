import styled from 'styled-components';

export const PostNewsStyle = styled.div`
  .post-news-container {
    &_top-bar {
      display: flex;
      justify-content: end;
      gap: 10px;
      background-color: white;
      padding: 8px;
      border-radius: 4px;
      margin-bottom: 18px;
      button {
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 4px;
        width: 100px;
      }
    }
    &_form-wrapper {
      background-color: white;
      padding: 8px;
      border-radius: 4px;
      min-height: 60vh;
      input, .ant-select-selector {
        background-color: #f1f5f9;
        border-radius: 2px;
      }
      &__submit-btn {
        display: flex;
        justify-content: right;
      }
      .ant-space-compact {
        width: 100%;
        .ant-form-item {
          flex: 1;
        }
      }
    }
  }
`;
