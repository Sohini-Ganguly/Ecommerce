import React from 'react';
import {
  PackageIcon,
  HeartIcon,
  User2Icon,
  Repeat2Icon,
  HelpCircleIcon,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const UserDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto p-6 md:p-12 animate-fade-in space-y-12">
      {/* Header */}
      <header>
        <h1 className="text-3xl font-extrabold text-primary mb-1">Hello Sohini</h1>
        <p className="text-gray-500 text-lg">Here's a quick look at your account activity.</p>
      </header>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Sidebar Card */}
        <aside className="bg-white text-gray-900 p-6 rounded-3xl shadow-xl border border-gray-200 flex flex-col space-y-8">
          <div className="flex items-center gap-5">
            <div className="bg-primary-100 w-20 h-20 rounded-full flex items-center justify-center text-4xl font-bold text-primary shadow-md select-none">
              S
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-gray-900">Sohini Ganguly</h2>
              <p className="text-gray-400 text-sm select-text">sohiniganguly854@gmail.com</p>
            </div>
          </div>

          <div className="space-y-4 text-sm text-gray-500">
            <div className="flex justify-between border-b border-gray-100 pb-2">
              <span>Joined</span>
              <span className="font-medium text-gray-700">Jan 15, 2024</span>
            </div>
            <div className="flex justify-between border-b border-gray-100 pb-2">
              <span>Member Level</span>
              <span className="font-medium text-gray-700">Gold</span>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {/* <button
              className="w-full bg-red-600 hover:bg-red-700 text-white rounded-lg py-3 font-semibold transition-shadow shadow-md hover:shadow-lg"
              type="button"
            >
              Sign Out
            </button> */}
            <button
              className="w-full border border-primary text-primary hover:bg-primary hover:text-white rounded-lg py-3 font-semibold transition"
              type="button"
            >
              Switch Account
            </button>
            <button
              className="w-full bg-gray-100 hover:bg-gray-200 rounded-lg py-3 font-semibold text-gray-700 transition"
              type="button"
            >
              Edit Profile
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="lg:col-span-2 space-y-10">
          {/* Your Orders */}
          <SectionCard
            title="Your Orders"
            icon={<PackageIcon size={22} className="text-primary" />}
            action={
              <button
                onClick={() => navigate('/orders')}
                className="text-primary font-medium hover:underline focus:outline-none"
              >
                View All
              </button>
            }
          >
            {[1, 2].map((order) => (
              <OrderCard
                key={order}
                orderId={`#LAYER${2000 + order}`}
                date={`May ${15 + order}, 2025`}
                items="Arctic Down Jacket x1, LayerUp Hoodie x2"
                status="Delivered"
              />
            ))}
          </SectionCard>

          {/* Buy Again */}
          <SectionCard
            title="Buy Again"
            icon={<Repeat2Icon size={22} className="text-primary" />}
            action={
              <button
                onClick={() => navigate('/buy-again')}
                className="text-primary font-medium hover:underline focus:outline-none"
              >
                See Suggestions
              </button>
            }
          >
            {['LayerUp Hoodie', 'WindShield Vest'].map((item) => (
              <ItemCard key={item} name={item} />
            ))}
          </SectionCard>

          {/* Wishlist */}
          <SectionCard
            title="Your Wishlist"
            icon={<HeartIcon size={22} className="text-primary" />}
            action={
              <button
                onClick={() => navigate('/wishlist')}
                className="text-primary font-medium hover:underline focus:outline-none"
              >
                View All
              </button>
            }
          >
            {['Thermal Puff Jacket', 'StormGuard Raincoat'].map((item) => (
              <ItemCard key={item} name={item} />
            ))}
          </SectionCard>

          {/* Account Settings */}
          <SectionCard
            title="Your Account"
            icon={<User2Icon size={22} className="text-primary" />}
            action={
              <button
                onClick={() => navigate('/account-settings')}
                className="text-primary font-medium hover:underline focus:outline-none"
              >
                Manage
              </button>
            }
          >
            <p className="text-gray-500 text-sm">
              Update your email, password, and preferences here.
            </p>
          </SectionCard>

          {/* Help Center */}
          <SectionCard
            title="Need Help?"
            icon={<HelpCircleIcon size={22} className="text-primary" />}
            action={
              <button
                onClick={() => navigate('/contact')}
                className="text-blue-600 font-medium hover:underline focus:outline-none"
              >
                Contact Support
              </button>
            }
          >
            <p className="text-gray-500 text-sm">
              Have questions or issues? Reach out to our support team — we're here to help!
            </p>
          </SectionCard>
        </main>
      </div>
    </div>
  );
};

// SectionCard Component
const SectionCard = ({
  title,
  icon,
  action,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  action: React.ReactNode;
  children: React.ReactNode;
}) => (
  <section className="bg-white p-6 rounded-3xl border border-gray-200 shadow-md space-y-6">
    <header className="flex items-center justify-between">
      <h2 className="text-2xl font-semibold flex items-center gap-3 text-gray-900">
        {icon} {title}
      </h2>
      <div>{action}</div>
    </header>
    <div className="space-y-4">{children}</div>
  </section>
);

// OrderCard Component
const OrderCard = ({
  orderId,
  date,
  items,
  status,
}: {
  orderId: string;
  date: string;
  items: string;
  status: string;
}) => (
  <div className="border border-gray-200 rounded-xl p-5 bg-gray-50 hover:bg-gray-100 transition cursor-pointer shadow-sm">
    <div className="flex justify-between text-sm text-gray-500 mb-2">
      <span>Order ID: {orderId}</span>
      <span>Placed on: {date}</span>
    </div>
    <div className="font-semibold text-gray-800">{items}</div>
    <div
      className={`text-sm mt-1 font-semibold ${
        status === 'Delivered' ? 'text-green-600' : 'text-yellow-600'
      }`}
    >
      Status: {status}
    </div>
  </div>
);

// ItemCard Component
const ItemCard = ({ name }: { name: string }) => (
  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-xl bg-white hover:bg-gray-50 transition cursor-pointer shadow-sm">
    <span className="text-sm font-medium text-gray-800">{name}</span>
    <button className="text-primary font-semibold hover:underline focus:outline-none">View</button>
  </div>
);

export default UserDashboard;
