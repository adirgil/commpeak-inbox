import {
  Avatar,
  Box,
  HStack,
  Text,
  VStack,
  Icon,
  IconButton,
  Button,
  Flex,
  Textarea,
} from "@chakra-ui/react";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { Contact, Conversation } from "../types";
import { IoMdSend } from "react-icons/io";

type Props = {
  contact: Contact;
  conversation: Conversation;
  sendMessage: (phone: string, message: string) => void;
};

const placeholderFields = ["first_name", "last_name", "city", "phone"];

function ConversationPanel({ contact, conversation, sendMessage }: Props) {
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [input]);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "auto" });
    }
  }, [conversation.messages]);

  useEffect(() => {
    setInput("");
  }, [conversation.phone]);

  const handleSend = () => {
    if (!input.trim()) return;

    const replacedText = input.replace(/\[([^\]]+)\]/g, (_, key) => {
      const val = (contact as any)[key];
      return val ?? `[${key}]`;
    });

    sendMessage(contact.phone, replacedText);
    setInput("");
  };

  const insertPlaceholder = useCallback(
    (placeholder: string) => {
      const cursorPos =
        (document.activeElement as HTMLInputElement)?.selectionStart ??
        input.length;
      const before = input.slice(0, cursorPos);
      const after = input.slice(cursorPos);
      const toInsert = `[${placeholder}]`;
      setInput(before + toInsert + after);
    },
    [input]
  );

  const formatDate = (iso: string) => {
    const date = new Date(iso);
    const today = new Date();

    const isSameDay =
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear();

    if (isSameDay) {
      return "Today";
    }

    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
  };

  return (
    <VStack align="stretch" height="100%" spacing={0}>
      <HStack
        height={20}
        p={4}
        borderBottom="1px solid var(--color-divider)"
        justifyContent="center"
      >
        <Avatar
          bg="blue.500"
          color="white"
          size="sm"
          name={`${contact.first_name} ${contact.last_name}`}
        />
        <Box>
          <Text fontWeight="bold" color="var(--color-text)">
            {contact.first_name} {contact.last_name}
          </Text>
          <Text fontSize="sm" color="var(--color-muted)">
            {conversation.messages.length} messages
          </Text>
        </Box>
      </HStack>

      <VStack
        flex="1"
        px={4}
        spacing={3}
        overflowY="auto"
        align="stretch"
        bg="var(--color-bg)"
      >
        {(() => {
          let lastRenderedDate = "";
          const sortedMessages = [...conversation.messages].sort(
            (a, b) =>
              new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
          );
          return sortedMessages.map((msg, index) => {
            const msgDate = formatDate(msg.timestamp);
            const showDateDivider = msgDate !== lastRenderedDate;
            lastRenderedDate = msgDate;

            return (
              <React.Fragment key={index}>
                {showDateDivider && (
                  <HStack
                    position="sticky"
                    top="0"
                    zIndex={2}
                    bg="var(--color-bg)"
                    justify="center"
                    mb={2}
                    p={4}
                  >
                    <Box
                      flex="1"
                      borderBottom="1px solid var(--color-divider)"
                      height="1px"
                    />
                    <Text px={3} fontSize="sm" color="var(--color-muted)">
                      {msgDate}
                    </Text>
                    <Box
                      flex="1"
                      borderBottom="1px solid var(--color-divider)"
                      height="1px"
                    />
                  </HStack>
                )}

                <Box
                  alignSelf={msg.sender === "me" ? "flex-end" : "flex-start"}
                  bg={
                    msg.sender === "me"
                      ? "var(--color-active)"
                      : "var(--color-incoming)"
                  }
                  color="var(--color-text)"
                  borderRadius="lg"
                  p={3}
                  maxWidth="70%"
                  textAlign="start"
                >
                  <Text whiteSpace="pre-wrap">{msg.text}</Text>
                  <Text
                    fontSize="xs"
                    color="var(--color-muted)"
                    mt={1}
                    textAlign="right"
                  >
                    {new Date(msg.timestamp).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: false,
                    })}
                  </Text>
                </Box>
              </React.Fragment>
            );
          });
        })()}

        <Box ref={messagesEndRef} />
      </VStack>

      <Box p={4}>
        <Flex
          w="full"
          h="full"
          border="1px solid var(--color-divider)"
          borderRadius="8px"
          flexDirection="column"
          justifyContent="space-between"
          p={2}
        >
          <Textarea
            ref={textareaRef}
            placeholder="Type a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            color="var(--color-text)"
            _placeholder={{ color: "var(--color-placeholder)" }}
            border="none"
            _focusVisible={{ border: "none" }}
            resize="none"
            minHeight="60px"
            maxHeight="200px"
          />

          <Flex justifyContent="space-between" alignItems="center">
            <HStack spacing={2} px={4} pt={2} pb={4} flexWrap="wrap">
              {placeholderFields.map((field) => {
                const isUsed = input.includes(`[${field}]`);
                return (
                  <Button
                    key={field}
                    size="sm"
                    variant={isUsed ? "solid" : "outline"}
                    colorScheme="blue"
                    borderRadius="full"
                    onClick={() => insertPlaceholder(field)}
                    onMouseDown={(e) => e.preventDefault()}
                  >
                    {field}
                  </Button>
                );
              })}
            </HStack>
            <IconButton
              aria-label="Send message"
              icon={<Icon as={IoMdSend} boxSize={5} />}
              bg="blue.500"
              color="white"
              borderRadius="base"
              onClick={handleSend}
              isDisabled={!input.trim()}
              _hover={{ bg: "blue.600" }}
              _disabled={{ bg: "gray.300", cursor: "not-allowed" }}
            />
          </Flex>
        </Flex>
      </Box>
    </VStack>
  );
}

export default ConversationPanel;
