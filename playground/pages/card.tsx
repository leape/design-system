import { Button } from '../../src/ui/button.js';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../../src/ui/card.js';
import { Demo } from '../layout.js';

export default function CardPage() {
  return (
    <>
      <Demo title="All parts">
        <Card className="pg-stack">
          <CardHeader>
            <CardTitle>Morning check-in</CardTitle>
            <CardDescription>Two minutes, three questions.</CardDescription>
          </CardHeader>
          <CardContent>Cards group related content on a surface with a fine border.</CardContent>
          <CardFooter>
            <Button variant="primary">Start</Button>
            <Button variant="ghost">Later</Button>
          </CardFooter>
        </Card>
      </Demo>
      <Demo title="asChild (article) and content only">
        <Card asChild className="pg-stack">
          <article aria-label="Content only">
            <CardContent>Content without header.</CardContent>
          </article>
        </Card>
      </Demo>
    </>
  );
}
