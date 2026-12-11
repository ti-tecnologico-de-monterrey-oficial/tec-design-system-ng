// url=https://www.figma.com/design/Q4t8qIM5fklC9I3Atc1BrZ/Bamboo-Design-System---Components?node-id=528-59470
// source=ui-angular/src/lib/components/bmb-ai-chat-bubble/bmb-ai-chat-bubble.component.ts
// component=BmbAiChatBubbleComponent
import figma from 'figma'
import { getIcon } from './icon-image'

const instance = figma.selectedInstance
const isThinking = instance.getEnum('isThinking', { false: false, true: true })
const error = instance.getEnum('error', { false: false, true: true })
const showActions = instance.getBoolean('showActions')
const isUser = instance.getEnum('role', { Chatbot: false, User: true })
const type = instance.getEnum('type', {
  'Text only': 'text',
  'With image': 'mixed',
  'Skill/Attachments': 'upload-file',
  Slots: 'template',
  Options: 'options',
  'Options (Secondary)': 'options',
}) ?? 'text'
const text = instance.getString('content') ?? 'Hello! How can I help you today?'
const content = {
  text,
  ...(type === 'upload-file' ? { fileName: 'service file name' } : {}),
  ...(type === 'mixed' ? { imageUrl: 'https://picsum.photos/600/400' } : {}),
  ...(type === 'options' ? {
    options: [{ id: '1', label: 'Option for conversational text-based prompts 1' }],
  } : {}),
}
const timestamp = instance.getString('timestamp')?.trim()
const time = timestamp?.match(/^(\d{1,2}):([0-5]\d)\s*(am|pm)$/i)
const hour = Number(time?.[1])
const date = time && hour >= 1 && hour <= 12
  ? '2026-05-05T' + String(hour % 12 + (time[3].toLowerCase() === 'pm' ? 12 : 0)).padStart(2, '0') + ':' + time[2] + ':00'
  : '2026-05-05T20:00:00'
const contentLiteral = JSON.stringify(content).replace(/</g, '\\u003c')

export default {
  example: figma.code`<script lang="ts">
export class ExampleComponent {
  handleGetAction(event: Parameters<BmbAiChatBubbleComponent['getAction']['emit']>[0]): void {
    console.info('getAction', event);
  }

  handleMessageEdited(event: Parameters<BmbAiChatBubbleComponent['messageEdited']['emit']>[0]): void {
    console.info('messageEdited', event);
  }

  handleMessageEditCancelled(event: Parameters<BmbAiChatBubbleComponent['messageEditCancelled']['emit']>[0]): void {
    console.info('messageEditCancelled', event);
  }

  handleGetOptionClicked(event: Parameters<BmbAiChatBubbleComponent['getOptionClicked']['emit']>[0]): void {
    console.info('getOptionClicked', event);
  }

  handleUploadFileRequested(event: Parameters<BmbAiChatBubbleComponent['uploadFileRequested']['emit']>[0]): void {
    console.info('uploadFileRequested', event);
  }

  handleImageNotFoundError(): void {
    console.info('imageNotFoundError');
  }

  ${type === 'template' ? 'message(template: TemplateRef<unknown>): BmbChatMessage { return {' : 'message: BmbChatMessage = {'}
    id: '1',
    type: '${type}',
    timestamp: new Date('${date}'),
    isUser: ${isUser ?? false},
    status: '${error ? 'error' : 'sent'}',
    like: false,
    dislike: false,
    content: ${type === 'template' ? '{ template }' : contentLiteral},
  ${type === 'template' ? '}; }' : '};'}
}
</script>

${type === 'template' ? figma.code`<ng-template #customTemplate><p>Root menu title</p></ng-template>` : figma.code``}
<bmb-ai-chat-bubble
  (getAction)="handleGetAction($event)"
  (messageEdited)="handleMessageEdited($event)"
  (messageEditCancelled)="handleMessageEditCancelled($event)"
  (getOptionClicked)="handleGetOptionClicked($event)"
  (uploadFileRequested)="handleUploadFileRequested($event)"
  (imageNotFoundError)="handleImageNotFoundError()"
  botIcon="${getIcon('bot_tecStandar')}"
  [message]="${type === 'template' ? 'message(customTemplate)' : 'message'}"
  [isThinking]="${isThinking ?? false}"
  [showActions]="${showActions ?? true}"
  [actions]="['repeat', 'voice', 'copy', 'like', 'dislike']"
/>`,
  imports: [
    ...(type === 'template' ? ["import type { TemplateRef } from '@angular/core'"] : []),
    "import type { BmbChatMessage } from '@ti-tecnologico-de-monterrey-oficial/ds-ng'",
    "import { BmbAiChatBubbleComponent } from '@ti-tecnologico-de-monterrey-oficial/ds-ng'",
  ],
  id: 'bmb-ai-chat-bubble',
}
