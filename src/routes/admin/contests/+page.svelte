<script>
  import { enhance } from '$app/forms';

  export let data;
  export let form;

  let selectedProblems = [];
</script>

<div class="p-8">
  <h1 class="text-3xl font-bold mb-6">Manage Contests</h1>

  <div class="bg-white rounded-lg shadow p-6 mb-6">
    <h2 class="text-xl font-semibold mb-4">Create New Contest</h2>

    {#if form?.success}
      <div class="mb-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded-md text-sm">
        Contest created successfully!
      </div>
    {/if}

    <form method="POST" use:enhance>
      <div class="space-y-4">
        <div>
          <label for="name" class="block text-sm font-medium mb-1">Contest Name</label>
          <input type="text" id="name" name="name" required class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label for="start_time" class="block text-sm font-medium mb-1">Start Time</label>
            <input type="datetime-local" id="start_time" name="start_time" required class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>

          <div>
            <label for="end_time" class="block text-sm font-medium mb-1">End Time</label>
            <input type="datetime-local" id="end_time" name="end_time" required class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium mb-2">Select Problems</label>
          <div class="border border-gray-300 rounded-md p-4 max-h-60 overflow-y-auto">
            {#each data.allProblems as problem}
              <label class="flex items-center gap-2 py-2 hover:bg-gray-50 px-2 rounded cursor-pointer">
                <input
                  type="checkbox"
                  name="problems"
                  value={problem.id}
                  bind:group={selectedProblems}
                  class="rounded border-gray-300 text-primary focus:ring-primary"
                />
                <span class="text-sm">{problem.title}</span>
              </label>
            {:else}
              <p class="text-sm text-gray-500">No problems available. Create problems first.</p>
            {/each}
          </div>
          <p class="text-xs text-muted-foreground mt-1">Selected: {selectedProblems.length} problem(s)</p>
        </div>

        <button type="submit" class="bg-primary text-white px-6 py-2 rounded-md hover:bg-primary/90 transition-colors font-medium">
          Create Contest
        </button>
      </div>
    </form>
  </div>

  <div class="bg-white rounded-lg shadow overflow-hidden">
    <table class="w-full">
      <thead class="bg-gray-50 border-b">
        <tr>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Start Time</th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">End Time</th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Problems</th>
        </tr>
      </thead>
      <tbody class="bg-white divide-y divide-gray-200">
        {#each data.contests as contest}
          <tr>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#{contest.id}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{contest.name}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(contest.start_time).toLocaleString()}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(contest.end_time).toLocaleString()}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{contest.problem_count}</td>
          </tr>
        {:else}
          <tr>
            <td colspan="5" class="px-6 py-8 text-center text-gray-500">No contests created yet</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>

