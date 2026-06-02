import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/demo/contact')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/demo/contact"!</div>
}
