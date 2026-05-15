import React, { useState, useEffect, useMemo } from 'react';
import { Button, InputNumber, Switch, Space } from 'antd';
import _isEqual from 'lodash/isEqual';

interface Behavior {
  close_after?: number;
  close_on_esc?: boolean;
  show_on_load?: boolean;
  show_on_click?: boolean;
  show_on_scroll?: boolean;
  show_after_delay?: number;
  do_not_show_again?: boolean;
  show_on_time_spent?: number;
  show_on_exit_intent?: boolean;
  close_on_overlay_click?: boolean;
}

interface BehaviorSectionProps extends Partial<Behavior> {
  onUpdate: (data: Behavior) => void;
}

const BehaviorSection: React.FC<BehaviorSectionProps> = ({
  onUpdate,
  close_after = 900,
  close_on_esc = true,
  show_on_load = true,
  show_on_click = false,
  show_on_scroll = false,
  show_after_delay = 0,
  do_not_show_again = true,
  show_on_time_spent = 0,
  show_on_exit_intent = false,
  close_on_overlay_click = true,
}) => {
  // Memoize the default values based on the current props.
  const defaultValues = useMemo<Behavior>(() => ({
    close_after,
    close_on_esc,
    show_on_load,
    show_on_click,
    show_on_scroll,
    show_after_delay,
    do_not_show_again,
    show_on_time_spent,
    show_on_exit_intent,
    close_on_overlay_click,
  }), [
    close_after,
    close_on_esc,
    show_on_load,
    show_on_click,
    show_on_scroll,
    show_after_delay,
    do_not_show_again,
    show_on_time_spent,
    show_on_exit_intent,
    close_on_overlay_click,
  ]);

  // Initialize state with default values.
  const [state, setState] = useState<Behavior>(defaultValues);

  // When the defaults (props) change, update the state accordingly.
  useEffect(() => {
    setState(defaultValues);
  }, [defaultValues]);

  // Change handler for updates.
  const handleChange = <K extends keyof Behavior>(key: K, value: Behavior[K]) => {
    setState((prev) => ({ ...prev, [key]: value }));
  };

  // Update button click handler.
  const handleUpdate = () => {
    onUpdate(state);
  };

  // Check if the current state is identical to the defaultValues
  const isDisabled = useMemo(() => _isEqual(state, defaultValues), [state, defaultValues]);

  return (
    <div>
      <h2 className="text-lg font-bold mb-2">Behavior</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Space>
          <span>Show on Load</span>
          <Switch checked={state.show_on_load} onChange={(v) => handleChange('show_on_load', v)} />
        </Space>
        <Space>
          <span>Show on Click</span>
          <Switch checked={state.show_on_click} onChange={(v) => handleChange('show_on_click', v)} />
        </Space>
        <Space>
          <span>Show on Scroll</span>
          <Switch checked={state.show_on_scroll} onChange={(v) => handleChange('show_on_scroll', v)} />
        </Space>
        <Space>
          <span>Show on Exit Intent</span>
          <Switch checked={state.show_on_exit_intent} onChange={(v) => handleChange('show_on_exit_intent', v)} />
        </Space>
        <Space>
          <span>Close on ESC</span>
          <Switch checked={state.close_on_esc} onChange={(v) => handleChange('close_on_esc', v)} />
        </Space>
        <Space>
          <span>Close on Overlay Click</span>
          <Switch checked={state.close_on_overlay_click} onChange={(v) => handleChange('close_on_overlay_click', v)} />
        </Space>
        <Space>
          <span>Do Not Show Again</span>
          <Switch checked={state.do_not_show_again} onChange={(v) => handleChange('do_not_show_again', v)} />
        </Space>
        <Space>
          <span>Show After Delay (sec)</span>
          <InputNumber min={0} value={state.show_after_delay} onChange={(v) => handleChange('show_after_delay', v ?? 0)} />
        </Space>
        <Space>
          <span>Show After Time Spent (sec)</span>
          <InputNumber min={0} value={state.show_on_time_spent} onChange={(v) => handleChange('show_on_time_spent', v ?? 0)} />
        </Space>
        <Space>
          <span>Close After (sec)</span>
          <InputNumber min={0} value={state.close_after} onChange={(v) => handleChange('close_after', v ?? 0)} />
        </Space>
      </div>
      <Button disabled={isDisabled} type="primary" className="mt-4" onClick={handleUpdate}>
        Update Behavior
      </Button>
    </div>
  );
};

export default BehaviorSection;
