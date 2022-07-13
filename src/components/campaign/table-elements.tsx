import { Campaign } from "../../protocols/protocols";
import TableRow from "./table-row";

const TableElements: React.FC<{ campaigns: Campaign[] }> = ({ campaigns }) => {
  const makeTableRow = () => {
    return (
      <tbody>
        {campaigns.map((element) => <TableRow campaign={element} key={ element._id } />)}
      </tbody>
    )
  }

  return makeTableRow();
}

export default TableElements;