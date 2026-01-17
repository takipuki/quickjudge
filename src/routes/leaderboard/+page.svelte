<script>
  export let data;
</script>

<div class="p-8">
  <h1 class="text-3xl font-bold mb-6">Leaderboard</h1>
  
  <div class="bg-white rounded-lg shadow overflow-hidden">
    <table class="w-full">
      <thead class="bg-gray-50 border-b">
        <tr>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rank</th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Username</th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Problems Solved</th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Submissions</th>
        </tr>
      </thead>
      <tbody class="bg-white divide-y divide-gray-200">
        {#each data.leaderboard as entry, index}
          <tr class="{entry.is_current ? 'bg-blue-50' : ''}">
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
              {#if index === 0}
                <span class="text-yellow-500">🥇</span>
              {:else if index === 1}
                <span class="text-gray-400">🥈</span>
              {:else if index === 2}
                <span class="text-orange-600">🥉</span>
              {:else}
                {index + 1}
              {/if}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
              {entry.username}
              {#if entry.is_current}
                <span class="ml-2 text-xs text-blue-600">(You)</span>
              {/if}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{entry.solved}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{entry.submissions}</td>
          </tr>
        {:else}
          <tr>
            <td colspan="4" class="px-6 py-8 text-center text-gray-500">No data available</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>

