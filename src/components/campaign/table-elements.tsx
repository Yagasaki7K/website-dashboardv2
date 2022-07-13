import { Campaign } from "../../protocols/protocols";
import TableRow from "./table-row";

type IHandle = {
    (props: any): any
}

const TableElements: React.FC<{ campaigns: Campaign[], handle: IHandle, deleted: IHandle }> = ({ campaigns, deleted, handle,  }) => {
  const makeTableRow = () => {
    return (
      <tbody>
            {campaigns.map((element) => <TableRow campaign={element} key={element._id} handle={handle} deleted={deleted} />)}
      </tbody>
    )
  }

  return makeTableRow();
}

export default TableElements;