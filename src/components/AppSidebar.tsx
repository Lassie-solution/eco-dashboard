import {
  Home,
  ArrowLeftRight,
  CreditCard,
  FileText,
  Users,
  Database,
  UserCircle,
  FolderOpen,
  FileText as Task,
  BarChart3,
  Settings,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

const menuItems = [
  {
    group: "DASHBOARD",
    items: [
      { title: "Dashboard", icon: Home, url: "/" },
    ],
  },
  {
    group: "GESTÃO FINANCEIRA",
    items: [
      { title: "Transações", icon: ArrowLeftRight, url: "/transactions" },
      { title: "Projeção", icon: BarChart3, url: "/projection" },
      { title: "Faturas", icon: FileText, url: "/invoices" },
      { title: "Contas a Receber", icon: CreditCard, url: "/receivables" },
      { title: "Contas Bancárias", icon: Database, url: "/bank-accounts" },
      { title: "Planejamento Financeiro", icon: FolderOpen, url: "/financial-planning" },
    ],
  },
  {
    group: "GESTÃO DE PESSOAS",
    items: [
      { title: "Clientes", icon: Users, url: "/clients" },
    ],
  },
  {
    group: "ORGANIZAÇÃO",
    items: [
      { title: "Dashboard de Processos", icon: Task, url: "/processes" },
      { title: "Kanban", icon: Task, url: "/kanban" },
      { title: "Tarefas", icon: Task, url: "/tasks" },
      { title: "Plano de Processos", icon: FileText, url: "/process-plan" },
      { title: "Automação", icon: Settings, url: "/automation" },
    ],
  },
];

export function AppSidebar() {
  return (
    <Sidebar className="w-64">
      <div className="h-16 flex items-center px-4 border-b border-sidebar-border bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-lg">
            <BarChart3 className="w-6 h-6 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-white font-bold text-lg tracking-tight">EcoDash</span>
            <span className="text-white/80 text-xs">Analytics Platform</span>
          </div>
        </div>
      </div>
      <SidebarContent>
        {menuItems.map((section) => (
          <SidebarGroup key={section.group}>
            <SidebarGroupLabel className="text-xs text-sidebar-foreground opacity-60 font-semibold px-4">
              {section.group}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {section.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <NavLink
                        to={item.url}
                        className={({ isActive }) =>
                          cn(
                            "flex items-center gap-3 px-4 py-2 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors",
                            isActive && "bg-sidebar-accent text-sidebar-primary"
                          )
                        }
                      >
                        <item.icon className="h-4 w-4" />
                        <span className="text-sm">{item.title}</span>
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  );
}