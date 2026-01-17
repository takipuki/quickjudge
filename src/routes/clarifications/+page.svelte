<script>
  import { enhance } from '$app/forms';

  export let data;
  export let form;
</script>

<div class="p-8">
  <div class="max-w-4xl mx-auto">
    <h1 class="text-3xl font-bold mb-6">Clarifications</h1>

    <div class="bg-white rounded-lg shadow p-6 mb-6">
      <h2 class="text-xl font-semibold mb-4">Ask a Question</h2>

      {#if form?.success}
        <div class="mb-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded-md text-sm">
          Question submitted successfully!
        </div>
      {/if}

      <form method="POST" action="?/ask" use:enhance>
        <div class="space-y-4">
          <div>
            <label for="problem" class="block text-sm font-medium mb-1">Problem (Optional)</label>
            <select id="problem" name="problem_id" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
              <option value="">General Question</option>
              {#each data.problems as problem}
                <option value={problem.id}>{problem.title}</option>
              {/each}
            </select>
          </div>

          <div>
            <label for="question" class="block text-sm font-medium mb-1">Question</label>
            <textarea id="question" name="question" required rows="4" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"></textarea>
          </div>

          <button type="submit" class="bg-primary text-white px-6 py-2 rounded-md hover:bg-primary/90 transition-colors font-medium">
            Submit Question
          </button>
        </div>
      </form>
    </div>

    <div class="space-y-4">
      {#each data.clarifications as clarification}
        <div class="bg-white rounded-lg shadow p-6">
          <div class="flex items-start justify-between mb-3">
            <div class="flex-1">
              <div class="flex items-center gap-2 mb-2">
                <span class="font-semibold">{clarification.username}</span>
                {#if clarification.problem_title}
                  <span class="text-xs px-2 py-1 bg-secondary rounded-md">{clarification.problem_title}</span>
                {/if}
              </div>
              <p class="text-sm text-muted-foreground">{new Date(clarification.created_at).toLocaleString()}</p>
            </div>
          </div>

          <div class="mb-3">
            <p class="font-medium mb-1">Question:</p>
            <p class="text-gray-700">{clarification.question}</p>
          </div>

          {#if clarification.answer}
            <div class="mt-4 p-4 bg-green-50 border-l-4 border-green-500">
              <p class="font-medium mb-1 text-green-900">Answer:</p>
              <p class="text-gray-700">{clarification.answer}</p>
            </div>
          {:else if data.user.is_admin}
            <form method="POST" action="?/answer" use:enhance class="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-md">
              <input type="hidden" name="clarification_id" value={clarification.id} />
              <label for="answer_{clarification.id}" class="block text-sm font-medium mb-2">Admin Reply:</label>
              <textarea
                id="answer_{clarification.id}"
                name="answer"
                required
                rows="3"
                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary mb-2"
              ></textarea>
              <button type="submit" class="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 transition-colors text-sm font-medium">
                Submit Answer
              </button>
            </form>
          {:else}
            <p class="text-sm text-yellow-600 italic">Waiting for answer...</p>
          {/if}
        </div>
      {:else}
        <div class="bg-white rounded-lg shadow p-6">
          <p class="text-center text-gray-500">No clarifications yet</p>
        </div>
      {/each}
    </div>
  </div>
</div>

