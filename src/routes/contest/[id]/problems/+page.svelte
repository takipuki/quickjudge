<script>
  export let data;
</script>

<div class="p-8">
  <div class="max-w-4xl mx-auto">
    <div class="mb-6">
      <a href="/dashboard" class="text-primary hover:underline text-sm">← Back to Dashboard</a>
    </div>

    <h1 class="text-3xl font-bold mb-2">{data.contest.name}</h1>
    <p class="text-muted-foreground mb-6">
      {new Date(data.contest.start_time).toLocaleString()} - {new Date(data.contest.end_time).toLocaleString()}
    </p>

    <div class="bg-white rounded-lg shadow">
      <div class="p-6 border-b border-gray-200">
        <h2 class="text-xl font-semibold">Problems</h2>
      </div>

      <div class="divide-y divide-gray-200">
        {#each data.problems as problem}
          <a href={data.contest.is_active ? `/problem/${problem.id}` : ''}
            class="{data.contest.is_active ? 'cursor-pointer' : 'cursor-default'} block p-6 hover:bg-gray-50 transition-colors"
          >
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-lg font-medium text-gray-900">{problem.title}</h3>
                <div class="flex gap-4 mt-2 text-sm text-muted-foreground">
                  <span>Time: {problem.time_limit}ms</span>
                  <span>Memory: {problem.memory_limit}MB</span>
                </div>
              </div>
              {#if problem.is_solved}
                <span class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">Solved</span>
              {/if}
            </div>
          </a>
        {:else}
          <div class="p-6 text-center text-gray-500">
            No problems in this contest yet
          </div>
        {/each}
      </div>
    </div>
  </div>
</div>

