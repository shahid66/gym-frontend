import {
  LayoutDashboard,
  Users,
  Dumbbell,
  Calendar,
  CreditCard,
  User,
  Settings,
} from "lucide-react";

export const sidebarMenus = {
  admin: [
    {
      label: "Dashboard",
      href: "/dashboard/admin",
      icon: LayoutDashboard,
    },
    {
      label: "Users",
      href: "/dashboard/admin/users",
      icon: Users,
    },
    {
      label: "Trainers",
      href: "/dashboard/admin/trainers",
      icon: Dumbbell,
    },
    {
      label: "Classes",
      href: "/dashboard/admin/classes",
      icon: Calendar,
    },
    {
      label: "Payments",
      href: "/dashboard/admin/payments",
      icon: CreditCard,
    },
    {
      label: "Settings",
      href: "/dashboard/admin/settings",
      icon: Settings,
    },
    {
  label: "Applications",
  href: "/dashboard/admin/applications",
  icon: Users,
},

  ],

  trainer: [
    {
      label: "Dashboard",
      href: "/dashboard/trainer",
      icon: LayoutDashboard,
    },
    {
      label: "My Classes",
      href: "/dashboard/trainer/classes",
      icon: Dumbbell,
    },
    {
      label: "Members",
      href: "/dashboard/trainer/members",
      icon: Users,
    },
    {
      label: "Schedule",
      href: "/dashboard/trainer/schedule",
      icon: Calendar,
    },
    {
  label: "My Classes",
  href: "/dashboard/trainer/classes",
  icon: Calendar,
},
  ],

  member: [
    {
      label: "Dashboard",
      href: "/dashboard/member",
      icon: LayoutDashboard,
    },
   {
  label: "My Bookings",
  href: "/dashboard/member/bookings",
  icon: Calendar,
},
    {
      label: "Payment History",
      href: "/dashboard/member/payments",
      icon: CreditCard,
    },
    {
      label: "Profile",
      href: "/dashboard/member/profile",
      icon: User,
    },
    {
  label: "Become Trainer",
  href: "/dashboard/member/become-trainer",
  icon: Dumbbell,
},
{
  label: "Classes",
  href: "/dashboard/member/classes",
  icon: Calendar,
},

  ],
};