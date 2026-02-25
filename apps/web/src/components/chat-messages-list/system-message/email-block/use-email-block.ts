import { useCallback, useMemo, useState } from 'react';

interface UseEmailBlockParams {
  content: string;
}

interface ParsedEmail {
  subject: string;
  body: string;
}

export const useEmailBlock = ({
  content: emailContent,
}: UseEmailBlockParams) => {
  const [isCopied, setIsCopied] = useState(false);

  const parsedEmail = useMemo((): ParsedEmail => {
    const content = emailContent.trim();

    // Parse subject from **Subject** pattern
    //! fix this
    // eslint-disable-next-line regexp/no-super-linear-backtracking
    const subjectMatch = content.match(/\*\*Subject\*\*\s*(.+)(?:\n|$)/);
    const subject = subjectMatch ? subjectMatch[1].trim() : '';

    // Get body (everything after subject line)
    let body = content;
    if (subjectMatch) {
      const subjectEndIndex =
        content.indexOf(subjectMatch[0]) + subjectMatch[0].length;
      body = content.slice(subjectEndIndex).trim();
    }

    return { subject, body };
  }, [emailContent]);

  const getPlainTextEmail = useCallback(() => {
    const { subject, body } = parsedEmail;
    return `Subject: ${subject}\n\n${body}`;
  }, [parsedEmail]);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(getPlainTextEmail());
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch {
      // Silently fail if clipboard access is denied
    }
  }, [getPlainTextEmail]);

  return {
    parsedEmail,
    isCopied,
    handleCopy,
  };
};
