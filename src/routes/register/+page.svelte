<script>
  import { enhance } from '$app/forms';
  
  export let form;
</script>

<div class="min-h-screen flex items-center justify-center bg-gray-50">
  <div class="w-full max-w-md">
    <div class="bg-white rounded-lg shadow-lg p-8">
      <h1 class="text-2xl font-bold text-center mb-6">Register for QuickJudge</h1>
      
      {#if form?.error}
        <div class="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-md text-sm">
          {form.error}
        </div>
      {/if}
      
      <form method="POST" use:enhance>
        <div class="space-y-4">
          <div>
            <label for="username" class="block text-sm font-medium mb-1">Username</label>
            <input type="text" id="username" name="username" required class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          
          <div>
            <label for="password" class="block text-sm font-medium mb-1">Password</label>
            <input type="password" id="password" name="password" required minlength="6" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          
          <div>
            <label for="confirm" class="block text-sm font-medium mb-1">Confirm Password</label>
            <input type="password" id="confirm" name="confirm" required minlength="6" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          
          <button type="submit" class="w-full bg-primary text-white py-2 rounded-md hover:bg-primary/90 transition-colors font-medium">
            Register
          </button>
        </div>
      </form>
      
      <p class="mt-4 text-center text-sm text-muted-foreground">
        Already have an account? <a href="/login" class="text-primary hover:underline">Login</a>
      </p>
    </div>
  </div>
</div>

