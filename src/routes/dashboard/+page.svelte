<script>
  export let data;
</script>

<div class="p-8">
  <h1 class="text-3xl font-bold mb-6">Dashboard</h1>

  {#if data.activeContest}
    <div class="bg-white rounded-lg shadow p-6 mb-6">
      <h2 class="text-xl font-semibold mb-4">Active Contest</h2>
      <div class="space-y-2">
        <p class="text-lg font-medium">{data.activeContest.name}</p>
        <p class="text-sm text-muted-foreground">Started: {new Date(data.activeContest.start_time).toLocaleString()}</p>
        <p class="text-sm text-muted-foreground">Ends: {new Date(data.activeContest.end_time).toLocaleString()}</p>
        <a href="/contest/{data.activeContest.id}/problems" class="inline-block mt-4 bg-primary text-white px-6 py-2 rounded-md hover:bg-primary/90 transition-colors font-medium">
          View Problems
        </a>
      </div>
    </div>
  {:else if data.upcomingContest}
    <div class="bg-white rounded-lg shadow p-6 mb-6">
      <h2 class="text-xl font-semibold mb-4">Upcoming Contest</h2>
      <div class="space-y-2">
        <p class="text-lg font-medium">{data.upcomingContest.name}</p>
        <p class="text-sm text-muted-foreground">Starts: {new Date(data.upcomingContest.start_time).toLocaleString()}</p>
        <p class="text-sm text-muted-foreground">Ends: {new Date(data.upcomingContest.end_time).toLocaleString()}</p>

        {#if data.countdown}
          <div class="mt-4 p-4 bg-primary/10 rounded-md">
            <p class="text-sm font-medium mb-2">Contest starts in:</p>
            <p class="text-2xl font-bold text-primary">{data.countdown}</p>
          </div>
        {/if}
      </div>
    </div>
  {:else}
    <div class="bg-white rounded-lg shadow p-6 mb-6">
      <p class="text-muted-foreground">No active or upcoming contests</p>
    </div>
  {/if}

  {#if data.allContests.length > 0}
    <div class="bg-white rounded-lg shadow p-6 mb-6">
      <h2 class="text-xl font-semibold mb-4">All Contests</h2>
      <div class="space-y-2">
        {#each data.allContests as contest}
          <a href="/contest/{contest.id}/problems" class="block p-4 border border-gray-200 rounded-md hover:bg-gray-50 transition-colors">
            <p class="font-medium">{contest.name}</p>
            <p class="text-sm text-muted-foreground">
              {new Date(contest.start_time).toLocaleString()} - {new Date(contest.end_time).toLocaleString()}
            </p>
          </a>
        {/each}
      </div>
    </div>
  {/if}

  <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
    <div class="bg-white rounded-lg shadow p-6">
      <h3 class="text-lg font-semibold mb-2">Total Submissions</h3>
      <p class="text-3xl font-bold text-primary">{data.stats.submissions}</p>
    </div>

    <div class="bg-white rounded-lg shadow p-6">
      <h3 class="text-lg font-semibold mb-2">Accepted</h3>
      <p class="text-3xl font-bold text-green-600">{data.stats.accepted}</p>
    </div>

    <div class="bg-white rounded-lg shadow p-6">
      <h3 class="text-lg font-semibold mb-2">Problems Solved</h3>
      <p class="text-3xl font-bold text-blue-600">{data.stats.solved}</p>
    </div>
  </div>
</div>

