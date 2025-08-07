export type Contact = {
  phone: string;
  first_name: string;
  last_name: string;
  city: string;
};

export type Message = {
  timestamp: string;
  sender: "me" | "contact";
  text: string;
};

export type Conversation = {
  phone: string;
  messages: Message[];
};
