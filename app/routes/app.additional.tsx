import {
  Page,
  Card,
  FormLayout,
  Checkbox,
  TextField,
  Select,
  Button,
} from '@shopify/polaris';
import { useState, useCallback } from 'react';
import { Form, useNavigation, useLoaderData } from 'react-router-dom';
import { HexColorPicker } from 'react-colorful';
import { eq } from 'drizzle-orm';
import { authenticate } from '../shopify.server';
import { db, sessions } from 'app/db';
import { settings } from '../db/schema'

export const action = async ({ request }) => {
  const { sessions } = await authenticate.admin(request);
  const shop = sessions.shop;

  const formData = await request.formData();

  const enabled = formData.get('enabled') === 'on';
  const color = formData.get('color')?.toString() || '#00ff00';

  const validPositions = ['top-left', 'top-right', 'bottom-left', 'bottom-right'] as const;
  let position = formData.get('position')?.toString() as typeof validPositions[number] | undefined;

  if (!validPositions.includes(position!)) {
    position = 'bottom-right'; // fallback default
  }

  const status = enabled ? 'on' : 'off'; // matches mysqlEnum('status', ['on', 'off'])

  const [existing] = await db
    .select()
    .from(settings)
    .where(eq(settings.shop, shop));

  try {
    if (existing) {
      await db
        .update(settings)
        .set({ status, color, position })
        .where(eq(settings.shop, shop));
    } else {
      await db.insert(settings).values({
        shop,
        status,
        color,
        position,
      });
    }

    return new Response(null, {
      status: 303,
      headers: { Location: '/app/additional' }, // redirect after save
    });
  } catch (error) {
    console.error('❌ DB Save Error:', error);
    return new Response('Failed to save settings', { status: 500 });
  }
};

export default function AdditionalSettings() {
  const data = useLoaderData();
  console.log(data)
  const navigation = useNavigation();

  const [enabled, setEnabled] = useState(false);
  const [color, setColor] = useState('#00ff00');
  const [position, setPosition] = useState('bottom-right');

  const handleToggleChange = useCallback((value) => setEnabled(value), []);
  const handleColorChange = useCallback((value) => setColor(value), []);
  const handlePositionChange = useCallback((value) => setPosition(value), []);

  return (
    <Page title="Widget Settings">
      <Card sectioned>
        <Form method="post">
          <FormLayout>
            <Checkbox
              label="Enable Button"
              checked={enabled}
              onChange={handleToggleChange}
            />
            <input type="hidden" name="enabled" value={enabled ? 'on' : 'off'} />

            <div style={{ maxWidth: 300 }}>
              <label style={{ fontWeight: 500 }}>Pick Button Color</label>
              <HexColorPicker color={color} onChange={handleColorChange} />
              <TextField label="Selected Color" value={color} disabled />
              <input type="hidden" name="color" value={color} />
            </div>

            <Select
              label="Position"
              options={[
                { label: 'Top Left', value: 'top-left' },
                { label: 'Top Right', value: 'top-right' },
                { label: 'Bottom Left', value: 'bottom-left' },
                { label: 'Bottom Right', value: 'bottom-right' },
              ]}
              onChange={handlePositionChange}
              value={position}
              name="position"
            />

            <Button primary submit disabled={navigation.state === 'submitting'}>
              {navigation.state === 'submitting' ? 'Saving…' : 'Save Settings'}
            </Button>
          </FormLayout>
        </Form>
      </Card>
    </Page>
  );
}
