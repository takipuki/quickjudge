<script>
  import { X } from 'lucide-svelte';

  export let data;

  let selectedSubmission = null;

  function getStatusColor(status) {
    switch (status) {
      case 'accepted': return 'text-green-600 bg-green-50';
      case 'wrong_answer': return 'text-red-600 bg-red-50';
      case 'runtime_error': return 'text-orange-600 bg-orange-50';
      case 'time_limit': return 'text-orange-600 bg-orange-50';
      case 'compilation_error': return 'text-orange-600 bg-yellow-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  }

  function formatStatus(status) {
    return status.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  }

  function viewCode(submission) {
    selectedSubmission = submission;
  }

  function closeModal() {
    selectedSubmission = null;
  }
</script>

<div class="p-8">
  <h1 class="text-3xl font-bold mb-6">My Submissions</h1>

  <div class="bg-white rounded-lg shadow overflow-hidden">
    <table class="w-full">
      <thead class="bg-gray-50 border-b">
        <tr>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
          {#if data.user.is_admin}
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Username</th>
          {/if}
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Problem</th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Submitted At</th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
        </tr>
      </thead>
      <tbody class="bg-white divide-y divide-gray-200">
        {#each data.submissions as submission}
          <tr>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#{submission.id}</td>
            {#if data.user.is_admin}
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{submission.username}</th>
            {/if}
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{submission.problem_title}</td>
            <td class="px-6 py-4 whitespace-nowrap">
              <span class="px-2 py-1 text-xs font-semibold rounded-full {getStatusColor(submission.status)}">
                {formatStatus(submission.status)}
              </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(submission.submitted_at).toLocaleString()}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm">
              <button on:click={() => viewCode(submission)} class="text-primary hover:underline">
                View Code
              </button>
            </td>
          </tr>
        {:else}
          <tr>
            <td colspan="5" class="px-6 py-8 text-center text-gray-500">No submissions yet</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>

{#if selectedSubmission}
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" on:click={closeModal}>
    <div class="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden" on:click|stopPropagation>
      <div class="flex items-center justify-between p-6 border-b border-gray-200">
        <div>
          <h2 class="text-xl font-semibold">Submission #{selectedSubmission.id}</h2>
          <p class="text-sm text-muted-foreground mt-1">{selectedSubmission.problem_title}</p>
        </div>
        <button on:click={closeModal} class="text-gray-400 hover:text-gray-600">
          <X size={24} />
        </button>
      </div>

      <div class="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
        <div class="mb-4 flex items-center gap-4">
          <span class="px-3 py-1 text-sm font-semibold rounded-full {getStatusColor(selectedSubmission.status)}">
            {formatStatus(selectedSubmission.status)}
          </span>
          <span class="text-sm text-muted-foreground">
            Submitted: {new Date(selectedSubmission.submitted_at).toLocaleString()}
          </span>
        </div>

        <div class="bg-gray-50 rounded-lg p-4 border border-gray-200">
          <pre class="text-sm overflow-x-auto"><code>{selectedSubmission.code}</code></pre>
        </div>
      </div>
    </div>
  </div>
{/if}
