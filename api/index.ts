import express, {
  type NextFunction,
  type Request,
  type Response,
} from 'express';
const { randomUUID } = require('node:crypto');

type TError = Error & { type?: string; code?: string };

const app = express();
import { z } from 'zod';

const createNoteSchema = z
  .object({
    title: z.string().trim().min(1),
    text: z.string().trim().nullish(),
    count: z.number().nonnegative(),
  })
  .transform(({ text, ...note }) => ({
    ...note,
    ...(!!text ? { text } : {}),
  }));

type TNote = z.infer<typeof createNoteSchema> & { id: string };

const notes: TNote[] = [42];

app.use(express.json());

app.get('/health', (request, response) => {
  return response.json({ status: 'ok' });
});

app.post('/notes', (request, response) => {
  const validation = createNoteSchema.safeParse(request.body);

  if (!validation.success) {
    return response.status(400).json({
      code: 'VALIDATION_ERROR',
      data: {
        fields: validation.error.issues.map(({ code, path }) => ({
          code,
          path,
        })),
      },
    });
  }

  const note = { id: randomUUID(), ...validation.data };
  notes.push(note);

  return response.status(201).json(note);
});

app.get('/notes', (request, response) => {
  return response.json(notes);
});

app.get('/notes/:id', (request, response, next) => {
  const { id } = request.params;

  const target = notes.find((note) => note.id === id);

  if (!target) {
    const error: TError = new Error('Note not found');
    error.code = 'NOTE_NOT_FOUND';

    return next(error);
  }

  return response.json(target);
});

app.get('/slow', async (request, response) => {
  await new Promise((resolve) => setTimeout(resolve, 5000));
  return response.json({ status: 'ok' });
});

app.use(
  (error: TError, request: Request, response: Response, next: NextFunction) => {
    if (error.type !== 'entity.parse.failed') {
      return next(error);
    }

    return response.status(400).json({
      error: { code: 'INVALID_JSON', message: 'Invalid JSON' },
    });
  },
);

app.use(
  (error: TError, request: Request, response: Response, next: NextFunction) => {
    if (error.code !== 'NOTE_NOT_FOUND') {
      return next(error);
    }

    return response.status(404).json({
      error: { code: error.code, message: error.message },
    });
  },
);

const PORT = z.coerce
  .number()
  .int()
  .min(1)
  .max(65535)
  .default(4000)
  .parse(process.env.PORT);

const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`Notes API listening on port ${PORT}`);
});

process.once('SIGTERM', () => {
  console.log('Shutdown started');
  server.close(() => {
    console.log('HTTP server closed')
  })
})