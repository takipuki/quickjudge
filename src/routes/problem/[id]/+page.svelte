<script>
  import { enhance } from '$app/forms';

  export let data;
  export let form;

  let file;
</script>

<div class="p-8">
  <div class="max-w-4xl mx-auto">
    <div class="mb-6">
      <a href="/dashboard" class="text-primary hover:underline text-sm">← Back to Dashboard</a>
    </div>

    <div class="bg-white rounded-lg shadow p-6 mb-6">
      <h1 class="text-3xl font-bold mb-4">{data.problem.title}</h1>

      <div class="flex gap-4 mb-6 text-sm">
        <div class="px-3 py-1 bg-secondary rounded-md">
          Time Limit: {data.problem.time_limit}ms
        </div>
        <div class="px-3 py-1 bg-secondary rounded-md">
          Memory Limit: {data.problem.memory_limit}MB
        </div>
      </div>

      <div class="prose max-w-none mb-6">
        <div class="whitespace-pre-wrap">{@html data.problem.statement}</div>
      </div>

      {#if data.sampleCases.length > 0}
        <div class="mt-6">
          <h2 class="text-xl font-semibold mb-4">Sample Test Cases</h2>
          {#each data.sampleCases as testCase, index}
            <div class="mb-4 border border-gray-200 rounded-md overflow-hidden">
              <div class="bg-gray-50 px-4 py-2 font-medium text-sm">
                Sample {index + 1}
              </div>
              <div class="grid grid-cols-2 divide-x">
                <div class="p-4">
                  <p class="text-sm font-medium text-gray-700 mb-2">Input:</p>
                  <pre class="text-sm bg-gray-50 p-2 rounded">{testCase.input}</pre>
                </div>
                <div class="p-4">
                  <p class="text-sm font-medium text-gray-700 mb-2">Output:</p>
                  <pre class="text-sm bg-gray-50 p-2 rounded">{testCase.output}</pre>
                </div>
              </div>
            </div>
          {/each}
        </div>
      {/if}
    </div>

    <div class="bg-white rounded-lg shadow p-6">
      <h2 class="text-xl font-semibold mb-4">Submit Solution</h2>

      {#if form?.success}
        <div class="mb-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded-md text-sm">
          Submission successful! Submission ID: {form.submissionId}
        </div>
      {/if}

      {#if form?.error}
        <div class="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-md text-sm">
          {form.error}
        </div>
      {/if}

      <form method="POST" enctype="multipart/form-data" use:enhance>
        <div class="space-y-4">
          <div>
            <label for="file" class="block text-sm font-medium mb-1">Upload Code File</label>
            <input type="file" id="file" name="file" accept=".c,.cpp" bind:files={file} required class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
            <p class="text-xs text-muted-foreground mt-1">Accepted formats: .c, .cpp</p>
          </div>

          <button type="submit" class="bg-primary text-white px-6 py-2 rounded-md hover:bg-primary/90 transition-colors font-medium">
            Submit
          </button>
        </div>
      </form>
    </div>
  </div>
</div>

