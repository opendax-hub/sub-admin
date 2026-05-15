import styled from 'styled-components';
export default styled.div`
  .user_photo {
    input {
      width: 7em;
      height: 7em;
      border-radius: 50%;
      object-fit: cover;
    }
  }
  thead tr th,
  tbody tr td {
    text-align: center;
  }
  .status--process {
    color: #ffc107;
  }
  .status--verify {
    color: #28a745;
  }
  .status--failed {
    color: #dc3545;
  }

  .custom-table {
    border: 1px solid #e8e8e8;
  }
  
  .custom-table thead th {
    border: 1px solid #e8e8e8;
  }
  
  .custom-table tbody td {
    border: 1px solid #e8e8e8;
  }
  .ModalBalance__content{
    width:70%;
  }
  .ModalBalance__bots{
    width:30%;
  }
  
`;
