import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { useHRStore } from '@/store/useHRStore'
import { Mail, MapPin, Phone, UsersRound } from 'lucide-react';
import { useEffect } from 'react'
import { useParams } from 'react-router';


function EmployeesDetailPage() {

  const { id } = useParams();
  const getEmployee = useHRStore(s => s.getEmployee);
  const employee = useHRStore(s => s.employee);

  useEffect(() => {
    getEmployee(Number(id));
  }, [id, getEmployee])

  if (!employee) return (
    <div className='w-full min-h-full flex justify-center items-center'>
      No Employee found with this id
    </div>
  )
  return (
    <div className='grid xl:grid-cols-4 px-4 '>
      {/* profile details */}
      <div className='xl:border-r px-4 py-4 space-y-4'>
        <div className='flex items-center gap-4 '>
          <Avatar size='xl'>
            <AvatarFallback className="text-4xl font-black">{employee.name[0].toUpperCase()}</AvatarFallback>
          </Avatar>
          <div>
            <h1 className='text-2xl font-semibold'>{employee.name}</h1>
            <span className='text-muted-foreground'>#{employee.userId}</span>
          </div>
        </div>
        <div>
          <h2 className='text-xl'>About</h2>
          <div className='space-y-3 py-2 *:flex *:gap-4'>
            <section >
              <span className='flex items-center gap-1 text-muted-foreground'> <Mail size={16} /> Email:</span>
              <p>{employee.email}</p>
            </section>
            <section >
              <span className='flex gap-1 items-center text-muted-foreground'> <Phone size={16} /> Phone:</span>
              <p>{employee.phone}</p>
            </section>
          </div>

        </div>
        <Separator />

        <div>
          <h2 className='text-xl'>Other Details</h2>
          <div className='space-y-3 py-2 *:flex *:gap-4'>
            <section >
              <span className='flex items-center gap-1 text-muted-foreground'> <MapPin size={16} /> address:</span>
              <p>{employee.address}</p>
            </section>
            <section >
              <span className='flex gap-1 items-center text-muted-foreground'> <UsersRound size={16} /> Manager:</span>
              <p>{employee.manager}</p>
            </section>
          </div>
        </div>
      </div>
      {/* leave history table */}
      <div className=' xl:col-span-3'></div>
    </div>
  )
}

export default EmployeesDetailPage