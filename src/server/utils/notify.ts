type EmailSender = {
  send: (to: string, content: string) => void;
};

type User = {
  email: string;
  name: string;
};

export function notify(user: User, emailSender: EmailSender) {
  const body = `Olá, ${user.name}`;
  emailSender.send(user.email, body);
}
