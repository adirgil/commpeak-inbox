import React, { createContext, useContext, useState, ReactNode } from "react";
import contactsJson from "../data/contacts.json";
import conversationsJson from "../data/conversations.json";
import { Contact, Conversation } from "../types";

type InboxContextType = {
  contacts: Contact[];
  conversations: Conversation[];
  selectedPhone: string | null;
  setSelectedPhone: (phone: string) => void;
  sendMessage: (phone: string, message: string) => void;
};

const InboxContext = createContext<InboxContextType | undefined>(undefined);

export const useInbox = () => {
  const context = useContext(InboxContext);
  if (!context) throw new Error("useInbox must be used within InboxProvider");
  return context;
};

export const InboxProvider = ({ children }: { children: ReactNode }) => {
  const [contacts] = useState<Contact[]>(contactsJson);
  const [conversations, setConversations] = useState<Conversation[]>(
    conversationsJson as Conversation[]
  );
  const [selectedPhone, setSelectedPhone] = useState<string | null>(null);

  const sendMessage = (phone: string, message: string) => {
    setConversations((prev) =>
      prev.map((conv) =>
        conv.phone === phone
          ? {
              ...conv,
              messages: [
                ...conv.messages,
                {
                  sender: "me",
                  text: message,
                  timestamp: new Date().toISOString(),
                },
              ],
            }
          : conv
      )
    );
  };

  return (
    <InboxContext.Provider
      value={{
        contacts,
        conversations,
        selectedPhone,
        setSelectedPhone,
        sendMessage,
      }}
    >
      {children}
    </InboxContext.Provider>
  );
};
