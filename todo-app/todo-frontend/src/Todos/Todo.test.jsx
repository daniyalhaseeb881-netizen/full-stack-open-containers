import React from 'react'
import { describe, test, expect, vi, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import Todo from './Todo'

afterEach(cleanup)

describe('Todo component', () => {
  test('renders incomplete todo and calls completeTodo on click', () => {
    const todo = { text: 'Test Docker build pipeline', done: false }
    const deleteTodo = vi.fn()
    const completeTodo = vi.fn()

    render(<Todo todo={todo} deleteTodo={deleteTodo} completeTodo={completeTodo} />)

    expect(screen.getByText('Test Docker build pipeline')).toBeDefined()
    expect(screen.getByText('This todo is not done')).toBeDefined()

    fireEvent.click(screen.getByText('Set as done'))
    expect(completeTodo).toHaveBeenCalledTimes(1)
    expect(completeTodo).toHaveBeenCalledWith(todo)
  })

  test('renders done todo and calls deleteTodo on click', () => {
    const todo = { text: 'Completed task', done: true }
    const deleteTodo = vi.fn()
    const completeTodo = vi.fn()

    render(<Todo todo={todo} deleteTodo={deleteTodo} completeTodo={completeTodo} />)

    expect(screen.getByText('Completed task')).toBeDefined()
    expect(screen.getByText('This todo is done')).toBeDefined()

    fireEvent.click(screen.getByText('Delete'))
    expect(deleteTodo).toHaveBeenCalledTimes(1)
    expect(deleteTodo).toHaveBeenCalledWith(todo)
  })
})
