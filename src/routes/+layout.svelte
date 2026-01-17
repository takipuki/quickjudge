<script>
  import '../app.css';
  import { page } from '$app/stores';
  import { Home, Trophy, FileText, MessageSquare, Settings, LogOut } from 'lucide-svelte';
  
  export let data;
  
  $: isAuth = $page.url.pathname === '/login' || $page.url.pathname === '/register';
  $: currentPath = $page.url.pathname;
</script>

{#if !isAuth && data.user}
  <div class="flex h-screen bg-gray-50">
    <!-- Sidebar -->
    <aside class="w-64 bg-white border-r border-gray-200 flex flex-col">
      <div class="p-4 border-b border-gray-200">
        <h1 class="text-xl font-bold text-primary">QuickJudge</h1>
        <p class="text-sm text-muted-foreground">@{data.user.username}</p>
      </div>
      
      <nav class="flex-1 p-4 space-y-1 overflow-y-auto">
        <a href="/dashboard" class="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-secondary transition-colors {currentPath === '/dashboard' ? 'bg-secondary' : ''}">
          <Home size={20} />
          <span>Dashboard</span>
        </a>
        
        <a href="/submissions" class="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-secondary transition-colors {currentPath === '/submissions' ? 'bg-secondary' : ''}">
          <FileText size={20} />
          <span>My Submissions</span>
        </a>
        
        <a href="/leaderboard" class="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-secondary transition-colors {currentPath === '/leaderboard' ? 'bg-secondary' : ''}">
          <Trophy size={20} />
          <span>Leaderboard</span>
        </a>
        
        <a href="/clarifications" class="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-secondary transition-colors {currentPath === '/clarifications' ? 'bg-secondary' : ''}">
          <MessageSquare size={20} />
          <span>Clarifications</span>
        </a>
        
        {#if data.user.is_admin}
          <div class="pt-4 mt-4 border-t border-gray-200">
            <p class="px-3 text-xs font-semibold text-muted-foreground mb-2">ADMIN</p>
            
            <a href="/admin/contests" class="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-secondary transition-colors {currentPath === '/admin/contests' ? 'bg-secondary' : ''}">
              <Settings size={20} />
              <span>Manage Contests</span>
            </a>
            
            <a href="/admin/problems" class="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-secondary transition-colors {currentPath === '/admin/problems' ? 'bg-secondary' : ''}">
              <FileText size={20} />
              <span>Manage Problems</span>
            </a>
          </div>
        {/if}
      </nav>
      
      <div class="p-4 border-t border-gray-200">
        <form method="POST" action="/logout">
          <button type="submit" class="flex items-center gap-3 px-3 py-2 w-full rounded-md hover:bg-secondary transition-colors text-red-600">
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </form>
      </div>
    </aside>
    
    <!-- Main Content -->
    <main class="flex-1 overflow-y-auto">
      <slot />
    </main>
  </div>
{:else}
  <slot />
{/if}

