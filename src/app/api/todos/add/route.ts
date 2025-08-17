import { NextRequest, NextResponse } from 'next/server';

interface TodoRequest {
  title: string;
  description: string;
  dueDate: string;
  priority: number;
}

export async function POST(request: NextRequest) {
  try {
    // Get the authorization header
    const authHeader = request.headers.get('authorization');
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'Access token is required' },
        { status: 401 }
      );
    }

    // Extract the JWT token
    const token = authHeader.substring(7);
    
    // TODO: Verify the JWT token here
    // This is where you would validate the token against your JWT secret
    // For now, we'll just check if it exists
    
    if (!token) {
      return NextResponse.json(
        { error: 'Invalid access token' },
        { status: 401 }
      );
    }

    // Parse the request body
    const body: TodoRequest = await request.json();
    
    // Validate required fields
    if (!body.title || !body.description || !body.dueDate) {
      return NextResponse.json(
        { error: 'Missing required fields: title, description, and dueDate are required' },
        { status: 400 }
      );
    }

    // Validate priority range (1-3)
    if (body.priority && (body.priority < 1 || body.priority > 3)) {
      return NextResponse.json(
        { error: 'Priority must be between 1 and 3' },
        { status: 400 }
      );
    }

    // Prepare the request body for the external API
    const todoData = {
      title: body.title,
      description: body.description,
      priority: body.priority || 1,
      dueDate: body.dueDate
    };
// console.log(token)
    // Make API call to the external todo server
    const response = await fetch('http://localhost:3005/todos', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}` // Forward the authorization token
      },
      body: JSON.stringify(todoData)
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return NextResponse.json(
        { error: errorData.error || 'Failed to create todo on external server' },
        { status: response.status }
      );
    }

    const createdTodo = await response.json();

    return NextResponse.json(
      { 
        message: 'Todo created successfully',
        todo: createdTodo 
      },
      { status: 201 }
    );

  } catch (error) {
    console.error('Error creating todo:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
