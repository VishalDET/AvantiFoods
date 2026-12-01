import { motion } from 'motion/react';
import React from 'react';

interface AnimatedHeadingProps {
  badgeText?: string;
  badgeIcon?: React.ReactNode;
  title: string;
  highlightWord?: string;
  highlightItalic?: boolean;
  description?: string;
  align?: 'center' | 'left';
  largeTitle?: boolean;
}

export default function AnimatedHeading({
  badgeText,
  badgeIcon,
  title,
  highlightWord,
  highlightItalic = true,
  description,
  align = 'center',
  largeTitle = false
}: AnimatedHeadingProps) {
  const words = title.split(' ');
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      }
    }
  };

  const wordVariants = {
    hidden: { y: 28, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const alignClasses = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
      className={`flex flex-col space-y-4 w-full ${alignClasses}`}
    >
      {badgeText && (
        <motion.div 
          variants={wordVariants}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#4A5D4E]/15 bg-[#4A5D4E]/5 shadow-sm"
        >
          {badgeIcon && <div className="text-[#4A5D4E] flex items-center justify-center">{badgeIcon}</div>}
          <span className="text-[10px] font-mono tracking-widest text-[#4A5D4E] uppercase font-bold">
            {badgeText}
          </span>
        </motion.div>
      )}

      <div className="overflow-hidden py-1">
        <h2 
          className={`${
            largeTitle ? 'text-4xl sm:text-6xl' : 'text-3xl sm:text-5xl'
          } font-serif font-bold text-[#2D2926] tracking-tight leading-tight`}
        >
          {words.map((word, i) => {
            const isHighlight = highlightWord && word.toLowerCase().includes(highlightWord.toLowerCase());
            return (
              <span key={i} className="inline-block mr-2 md:mr-3 overflow-hidden">
                <motion.span className="inline-block" variants={wordVariants}>
                  {isHighlight ? (
                    <span className={`text-[#4A5D4E] ${highlightItalic ? 'italic font-normal' : ''}`}>
                      {word}
                    </span>
                  ) : (
                    word
                  )}
                </motion.span>
              </span>
            );
          })}
        </h2>
      </div>

      {description && (
        <motion.p 
          variants={wordVariants}
          className="text-sm text-[#5C5751] font-sans font-light leading-relaxed max-w-2xl"
        >
          {description}
        </motion.p>
      )}
      
      {/* Dynamic expanding divider line */}
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: '48px' }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
        className="h-[2px] bg-gradient-to-r from-[#4A5D4E] to-[#A67B5B]"
      />
    </motion.div>
  );
}
