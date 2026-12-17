import { Badge } from '../ui/badge'
import { DrawerHeader, DrawerDescription, DrawerTitle } from '../ui/drawer'
import type { HrEmployeeTableRow } from '../table-items/employee-table-items/hr-employee-table-schema'
import { useEffect } from 'react'
import { useLeaveStore } from '@/store/useLeaveStore'
import { Separator } from '../ui/separator'
import { Label } from '../ui/label'
import { Button } from '../ui/button'
import { useNavigate } from 'react-router'

export default function HrEmployeeSheet({ emp }: { emp: HrEmployeeTableRow }) {
    const getStats = useLeaveStore(s => s.getLeaveStats)
    const empStats = useLeaveStore(s => s.leaveStats)
    const navigate = useNavigate()

    useEffect(() => {
        if (emp.userId) {
            getStats(emp.userId)
        }
    }, [getStats, emp.userId])

    const handleViewDetails = () => {
        navigate(`/hr/employees/${emp.userId}`)
    }

    return (
        <>
            <DrawerHeader className='mt-6'>
                <DrawerDescription>Employee ID: {emp.userId}</DrawerDescription>
                <DrawerTitle className="text-lg pb-2 font-semibold">{emp?.name}</DrawerTitle>
            </DrawerHeader>

            <Separator className='mb-6' />

            {/* Employee Info Row - readonly */}
            <div className='grid grid-cols-2 px-4 w-full gap-6 mb-6'>
                <div className='flex flex-col gap-1'>
                    <Label>Department</Label>
                    <p className="font-medium">{emp.dept}</p>
                </div>
                <div className='flex flex-col gap-1'>
                    <Label>Status</Label>
                    <Badge className='' variant="outline">
                        {emp.active ? "Active" : "Not Active"}
                    </Badge>
                </div>
            </div>

            <Separator className='mb-6' />

            {/* Leave Stats Grid - readonly, mirrors TableCellViewer grid */}
            <div className='grid grid-cols-2 gap-4 px-4 mb-6 *:flex *:flex-col *:gap-2 *:px-1'>
                <div className=''>
                    <Label>Leave Total</Label>
                    <p className='border border-input bg-input/20 rounded-sm p-1'>{empStats?.totalLeaves ?? 0}</p>
                </div>
                <div className=''>
                    <Label>Leave Requests</Label>
                    <p className='border border-input bg-input/20 rounded-sm p-1'>{empStats?.leaveRequests ?? 0}</p>
                </div>
                <div className=''>
                    <Label>Leave Used</Label>
                    <p className='border border-input bg-input/20 rounded-sm p-1'>{empStats?.usedLeaves ?? 0}</p>
                </div>
                <div className=''>
                    <Label>Leave Pending</Label>
                    <p className='border border-input bg-input/20 rounded-sm p-1'>{empStats?.pending ?? 0}</p>
                </div>
                <div className=''>
                    <Label>Leave Approved</Label>
                    <p className='border border-input bg-input/20 rounded-sm p-1'>{empStats?.approved ?? 0}</p>
                </div>
                <div className=''>
                    <Label>Leave Rejected</Label>
                    <p className='border border-input bg-input/20 rounded-sm p-1'>{empStats?.rejected ?? 0}</p>
                </div>
                <div className=''>
                    <Label>Leave Cancelled</Label>
                    <p className='border border-input bg-input/20 rounded-sm p-1'>{empStats?.cancelled ?? 0}</p>
                </div>
            </div>

            <div className='flex items-end h-full mb-4 justify-end mx-4'>
                <Button className={"w-full"} onClick={handleViewDetails}>Employee Details</Button>
            </div>
        </>
    )
}
