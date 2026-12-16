import { DataTable } from '@/components/table-items/data-table';
import { LeaveRequestTableColumns } from '@/components/table-items/leave-request-table-items/leave-request-table-columns';
import type { LeaveRequestTableRow } from '@/components/table-items/leave-request-table-items/leave-request-table-schema';
import { LeaveRequestTableTabs } from '@/components/table-items/leave-request-table-items/leave-request-table-tabs';
import { useLeaveStore } from '@/store/useLeaveStore'
import { useEffect } from 'react';


/*
list all the request
tabs all, pending and approved 
if panding a notification indicator on both sidebar tab and the pending tabs
action button to approve it should open a dialog box with text file to write reason

*/

function LeaveRequestsPage() {
  const leaveRequests = useLeaveStore(s => s.leaveRequests);
  const getLeaveRequests = useLeaveStore(s => s.getLeaveRequests);


  useEffect(() => {
    getLeaveRequests()
  }, [getLeaveRequests])


  return (
    <>
      {leaveRequests.length > 0 &&

        <DataTable<LeaveRequestTableRow>
          data={leaveRequests}
          columns={LeaveRequestTableColumns}
          tableTabs={LeaveRequestTableTabs}
          getRowId={(row) => row.requestId}
        />}
    </>
  )
}

export default LeaveRequestsPage