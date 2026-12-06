import { rotulosStatus } from './apresentacao';

export default function StatusPedido({ status }) {
  return <span className={'status-pedido status-' + status.toLowerCase()}>{rotulosStatus[status]}</span>;
}
