<script>
  import { enhance } from '$app/forms';
  import { Pencil, Trash2 } from 'lucide-svelte';

  export let data;
  export let form;

  let testCases = [{ input: '', output: '', isSample: false }];
  let editingProblem = null;

  function addTestCase() {
    testCases = [...testCases, { input: '', output: '', isSample: false }];
  }

  function removeTestCase(index) {
    testCases = testCases.filter((_, i) => i !== index);
  }

  function startEdit(problem) {
    editingProblem = { ...problem };
    // Load existing test cases for this problem
    const existingCases = data.problemTestCases[problem.id] || [];
    testCases = existingCases.length > 0 ? existingCases : [{ input: '', output: '', isSample: false }];
  }

  function cancelEdit() {
    editingProblem = null;
    testCases = [{ input: '', output: '', isSample: false }];
  }
</script>

<div class="p-8">
  <h1 class="text-3xl font-bold mb-6">Manage Problems</h1>

  <div class="bg-white rounded-lg shadow p-6 mb-6">
    <h2 class="text-xl font-semibold mb-4">{editingProblem ? 'Edit Problem' : 'Create New Problem'}</h2>

    {#if form?.success}
      <div class="mb-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded-md text-sm">
        Problem {editingProblem ? 'updated' : 'created'} successfully!
      </div>
    {/if}

    <form method="POST" action="?/{editingProblem ? 'update' : 'create'}" use:enhance on:submit={() => {
      if (!editingProblem) {
        testCases = [{ input: '', output: '', isSample: false }];
      }
      cancelEdit();
    }}>
      {#if editingProblem}
        <input type="hidden" name="problem_id" value={editingProblem.id} />
      {/if}

      <div class="space-y-4">
        <div>
          <label for="title" class="block text-sm font-medium mb-1">Problem Title</label>
          <input type="text" id="title" name="title" value={editingProblem?.title || ''} required class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
        </div>

        <div>
          <label for="statement" class="block text-sm font-medium mb-1">Problem Statement (supports LaTeX)</label>
          <textarea id="statement" name="statement" required rows="8" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary">{editingProblem?.statement || ''}</textarea>
          <p class="text-xs text-muted-foreground mt-1">Use $...$ for inline math and $...$ for display math</p>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label for="time_limit" class="block text-sm font-medium mb-1">Time Limit (ms)</label>
            <input type="number" id="time_limit" name="time_limit" value={editingProblem?.time_limit || 1000} required class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>

          <div>
            <label for="memory_limit" class="block text-sm font-medium mb-1">Memory Limit (MB)</label>
            <input type="number" id="memory_limit" name="memory_limit" value={editingProblem?.memory_limit || 256} required class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
        </div>

        <div>
          <div class="flex items-center justify-between mb-2">
            <label class="block text-sm font-medium">Test Cases</label>
            <button type="button" on:click={addTestCase} class="text-sm text-primary hover:underline">
              + Add Test Case
            </button>
          </div>

          <div class="space-y-4">
            {#each testCases as testCase, index}
              <div class="border border-gray-300 rounded-md p-4">
                <div class="flex items-center justify-between mb-3">
                  <span class="text-sm font-medium text-gray-700">Test Case {index + 1}</span>
                  {#if testCases.length > 1}
                    <button type="button" on:click={() => removeTestCase(index)} class="text-sm text-red-600 hover:underline">
                      Remove
                    </button>
                  {/if}
                </div>

                <div class="grid grid-cols-2 gap-4 mb-3">
                  <div>
                    <label for="input_{index}" class="block text-xs font-medium mb-1">Input</label>
                    <textarea
                      id="input_{index}"
                      name="test_input_{index}"
                      bind:value={testCase.input}
                      required
                      rows="3"
                      class="w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    ></textarea>
                  </div>

                  <div>
                    <label for="output_{index}" class="block text-xs font-medium mb-1">Output</label>
                    <textarea
                      id="output_{index}"
                      name="test_output_{index}"
                      bind:value={testCase.output}
                      required
                      rows="3"
                      class="w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    ></textarea>
                  </div>
                </div>

                <label class="flex items-center gap-2">
                  <input
                    type="checkbox"
                    name="test_sample_{index}"
                    bind:checked={testCase.isSample}
                    class="rounded border-gray-300 text-primary focus:ring-primary"
                  />
                  <span class="text-sm">Show as sample test case</span>
                </label>
              </div>
            {/each}
          </div>

          <input type="hidden" name="test_count" value={testCases.length} />
        </div>

        <div class="flex gap-2">
          <button type="submit" class="bg-primary text-white px-6 py-2 rounded-md hover:bg-primary/90 transition-colors font-medium">
            {editingProblem ? 'Update Problem' : 'Create Problem'}
          </button>
          {#if editingProblem}
            <button type="button" on:click={cancelEdit} class="bg-gray-200 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-300 transition-colors font-medium">
              Cancel
            </button>
          {/if}
        </div>
      </div>
    </form>
  </div>

  <div class="bg-white rounded-lg shadow overflow-hidden">
    <table class="w-full">
      <thead class="bg-gray-50 border-b">
        <tr>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time Limit</th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Memory Limit</th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Test Cases</th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
        </tr>
      </thead>
      <tbody class="bg-white divide-y divide-gray-200">
        {#each data.problems as problem}
          <tr>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#{problem.id}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{problem.title}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{problem.time_limit}ms</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{problem.memory_limit}MB</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{problem.test_count} ({problem.sample_count} samples)</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm">
              <div class="flex gap-2">
                <button on:click={() => startEdit(problem)} class="text-blue-600 hover:text-blue-800">
                  <Pencil size={16} />
                </button>
                <form method="POST" action="?/delete" use:enhance>
                  <input type="hidden" name="problem_id" value={problem.id} />
                  <button type="submit" class="text-red-600 hover:text-red-800">
                    <Trash2 size={16} />
                  </button>
                </form>
              </div>
            </td>
          </tr>
        {:else}
          <tr>
            <td colspan="6" class="px-6 py-8 text-center text-gray-500">No problems created yet</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
