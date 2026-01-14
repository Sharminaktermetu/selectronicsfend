import ActivityCast from '@/components/AdminDashboard/DashboardActivity/ActivityCast'
import Achievement from '@/components/AdminDashboard/AdminConent/AdminAchivement'

const AdminDashboardPage = () => {
    const heading = 'font-semibold text-lg md:text-xl mb-2 font-hind';
  const light = 'font-medium text-sm md:text-base font-hind';
  const layout = 'flex items-center gap-2';
  const inputTitle = 'bg-white shadow text-base capitalize';
  const card = 'bg-white shadow-md p-4 rounded-lg mb-4';
  return (
    <div>
      <ActivityCast/>
       <div className={card}>
        <Achievement
          heading={heading}
          light={light}

          lay={layout}
          inputTitle={inputTitle}
        />
      </div>
    </div>
  )
}

export default AdminDashboardPage
