import { useRef, useState } from 'react'
import { Pressable, ScrollView, StyleSheet, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import {
  ArrowDown,
  Bookmark,
  ChevronDown,
  ChevronUp,
  Image as ImageIcon,
} from 'lucide-react-native'
import {
  useColors,
  fonts,
  radius,
  spacing,
  typography,
} from '../../constants/theme'

//themed components
import ThemedView from '../ui/ThemedView'
import ThemedText from '../ui/ThemedText'

// One Průvodce article page (texts in data/guideArticles.js): image, title, lead,
// contents, chapters with „V kostce" and optional „Časté dotazy"
const Article = ({ article }) => {
  const palette = useColors()
  const insets = useSafeAreaInsets()
  // The ScrollView, so a tap in the contents can scroll it
  const scrollRef = useRef(null)
  // Where each chapter starts on the page, saved when it is drawn
  const chapterY = useRef({})
  // The question whose answer is shown (one at a time), null = all closed
  const [openQuestion, setOpenQuestion] = useState(null)

  return (
    <ThemedView style={styles.screen}>
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={{ paddingBottom: insets.bottom + spacing.xl }}
      >
        <View style={styles.section}>
          {/* Placeholder until the real illustrations exist */}
          <View
            style={[styles.image, { backgroundColor: palette.greySurface }]}
          >
            <ImageIcon size={32} color={palette.textAlt} strokeWidth={2} />
          </View>

          <ThemedText title={true} style={styles.title}>
            {article.title}
          </ThemedText>
          <ThemedText title={true} style={styles.lead}>
            {article.lead}
          </ThemedText>
          <View
            style={[styles.contents, { backgroundColor: palette.greySurface }]}
          >
            {article.chapters.map((chapter) => (
              <Pressable
                key={chapter.title}
                accessibilityRole="button"
                accessibilityHint="Přejde na kapitolu"
                onPress={() =>
                  scrollRef.current.scrollTo({
                    // + 8 skips the grey stripe above the chapter
                    y: (chapterY.current[chapter.title] ?? 0) + 8,
                    animated: true,
                  })
                }
                style={({ pressed }) => [
                  styles.contentsRow,
                  pressed && styles.pressed,
                ]}
              >
                <ThemedText title={true} style={styles.contentsText}>
                  {chapter.title}
                </ThemedText>
                <ArrowDown
                  size={20}
                  color={palette.secondary}
                  strokeWidth={2}
                />
              </Pressable>
            ))}
          </View>
        </View>

        {article.chapters.map((chapter) => (
          <View
            key={chapter.title}
            onLayout={(event) => {
              chapterY.current[chapter.title] = event.nativeEvent.layout.y
            }}
          >
            <View
              style={[styles.stripe, { backgroundColor: palette.greySurface }]}
            />
            <View style={styles.section}>
              <ThemedText title={true} style={styles.chapterTitle}>
                {chapter.title}
              </ThemedText>
              {chapter.paragraphs.map((paragraph) => (
                <ThemedText key={paragraph} style={styles.paragraph}>
                  {paragraph}
                </ThemedText>
              ))}
              <View
                style={[
                  styles.summary,
                  { backgroundColor: palette.mutedSurface },
                ]}
              >
                <View style={styles.summaryLabel}>
                  <Bookmark
                    size={16}
                    color={palette.secondary}
                    strokeWidth={2}
                  />
                  <ThemedText title={true} style={styles.summaryLabelText}>
                    V kostce
                  </ThemedText>
                </View>
                <ThemedText style={styles.summaryText}>
                  {chapter.summary}
                </ThemedText>
              </View>
            </View>
          </View>
        ))}

        {/* „Časté dotazy" are optional: an article without questions has none */}
        {article.questions?.length > 0 && (
          <View>
            <View
              style={[styles.stripe, { backgroundColor: palette.greySurface }]}
            />
            <View style={styles.section}>
              <ThemedText title={true} style={styles.chapterTitle}>
                Časté dotazy
              </ThemedText>
              {article.questions.map((item) => {
                const isOpen = openQuestion === item.question
                const Chevron = isOpen ? ChevronUp : ChevronDown

                return (
                  <View
                    key={item.question}
                    style={[
                      styles.faqItem,
                      { borderTopColor: palette.hairline },
                    ]}
                  >
                    <Pressable
                      accessibilityRole="button"
                      accessibilityState={{ expanded: isOpen }}
                      // A tap on the open question closes it, a tap on another opens that one
                      onPress={() =>
                        setOpenQuestion(isOpen ? null : item.question)
                      }
                      style={({ pressed }) => [
                        styles.faqRow,
                        pressed && styles.pressed,
                      ]}
                    >
                      <ThemedText title={true} style={styles.faqQuestion}>
                        {item.question}
                      </ThemedText>
                      <Chevron
                        size={20}
                        color={palette.secondary}
                        strokeWidth={2}
                      />
                    </Pressable>
                    {isOpen && (
                      <ThemedText style={styles.faqAnswer}>
                        {item.answer}
                      </ThemedText>
                    )}
                  </View>
                )
              })}
            </View>
          </View>
        )}
      </ScrollView>
    </ThemedView>
  )
}

export default Article

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  section: {
    paddingHorizontal: spacing.screen,
    paddingVertical: spacing.lg,
  },
  image: {
    height: 180,
    borderRadius: radius.card,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  title: {
    ...typography.headlineLg,
  },
  lead: {
    // One step above the paragraphs: same size, medium weight, darker color
    ...typography.bodyLg,
    fontFamily: fonts.medium,
    marginTop: spacing.xs,
  },
  stripe: {
    height: 8,
  },
  chapterTitle: {
    ...typography.headlineSm,
    // Bold like the rows below it, otherwise the heading looks weaker than them
    fontFamily: fonts.bold,
    marginBottom: spacing.sm,
  },
  paragraph: {
    ...typography.bodyLg,
    marginBottom: spacing.sm,
  },
  summary: {
    marginTop: spacing.xs,
    padding: spacing.md,
    borderRadius: radius.default,
    gap: spacing['2xs'],
  },
  summaryLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  summaryLabelText: {
    ...typography.labelMd,
  },
  summaryText: {
    ...typography.bodyLg,
  },
  contents: {
    marginTop: spacing.lg,
    paddingVertical: spacing.xs,
    borderRadius: 20,
  },
  contentsRow: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    // Two-line titles don't touch the rows next to them
    paddingVertical: spacing.xs,
  },
  contentsText: {
    flex: 1,
  },
  pressed: {
    opacity: 0.7,
  },
  faqItem: {
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  faqRow: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
  },
  faqQuestion: {
    // At least as big as the answer, so the questions don't look weaker
    ...typography.bodyLg,
    fontFamily: fonts.bold,
    flex: 1,
  },
  faqAnswer: {
    ...typography.bodyLg,
    paddingBottom: spacing.md,
  },
})
