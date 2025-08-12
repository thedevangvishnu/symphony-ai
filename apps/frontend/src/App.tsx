import { Button } from '@symphony-ai/ui';

function App() {
  return (
    <div className='w-full h-screen flex flex-col items-center justify-center'>
      <h1 className='text-2xl font-semibold text-foreground'>Symphony AI</h1>
      <Button variant='default' size='lg' onClick={() => console.log('clicked')}>
        Click me
      </Button>
    </div>
  );
}

export default App;
