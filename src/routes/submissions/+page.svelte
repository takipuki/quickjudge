<script>
  export let data;

  function getStatusColor(status) {
    switch (status) {
      case 'accepted': return 'text-green-600 bg-green-50';
      case 'wrong_answer': return 'text-red-600 bg-red-50';
      case 'time_limit': return 'text-orange-600 bg-orange-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  }

  function formatStatus(status) {
    return status.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  }
</script>

<div class="p-8">
  <h1 class="text-3xl font-bold mb-6">My Submissions</h1>

  <div class="bg-white rounded-lg shadow overflow-hidden">
    <table class="w-full">
      <thead class="bg-gray-50 border-b">
        <tr>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Problem</th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Submitted At</th>
        </tr>
      </thead>
      <tbody class="bg-white divide-y divide-gray-200">
        {#each data.submissions as submission}
          <tr>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#{submission.id}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{submission.problem_title}</td>
            <td class="px-6 py-4 whitespace-nowrap">
              <span class="px-2 py-1 text-xs font-semibold rounded-full {getStatusColor(submission.status)}">
                {formatStatus(submission.status)}
              </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(submission.submitted_at).toLocaleString()}</td>
          </tr>
        {:else}
          <tr>
            <td colspan="4" class="px-6 py-8 text-center text-gray-500">No submissions yet</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>

