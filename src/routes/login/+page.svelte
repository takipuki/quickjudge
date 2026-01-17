<script>
  import { enhance } from '$app/forms';
  
  export let form;
</script>

<div class="min-h-screen flex items-center justify-center bg-gray-50">
  <div class="w-full max-w-md">
    <div class="bg-white rounded-lg shadow-lg p-8">
      <h1 class="text-2xl font-bold text-center mb-6">QuickJudge Login</h1>
      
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
            <input type="password" id="password" name="password" required class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          
          <button type="submit" class="w-full bg-primary text-white py-2 rounded-md hover:bg-primary/90 transition-colors font-medium">
            Login
          </button>
        </div>
      </form>
      
      <p class="mt-4 text-center text-sm text-muted-foreground">
        Don't have an account? <a href="/register" class="text-primary hover:underline">Register</a>
      </p>
      
      <div class="mt-6 p-3 bg-blue-50 border border-blue-200 rounded-md text-sm">
        <p class="font-medium">Demo Credentials:</p>
        <p>Admin: admin / admin123</p>
      </div>
    </div>
  </div>
</div>

