import React, { useState, useMemo } from 'react';
import { Button } from 'antd';
import Select from 'react-select';
import _isEqual from 'lodash/isEqual';
import chroma from 'chroma-js';
import {
  countryOptions,
  deviceOptions,
  OptionType,
  pageOptions,
  userGroupOptions,
  loginOptions,
} from '../../config';

const customStyles = {
  multiValue: (styles: any, { data }: any) => ({
    ...styles,
    backgroundColor: data.color ? chroma(data.color).alpha(0.1).css() : undefined,
    color: data.color,
  }),
  multiValueLabel: (styles: any, { data }: any) => ({
    ...styles,
    color: data.color,
    fontWeight: 'bold',
  }),
  multiValueRemove: (styles: any, { data }: any) => ({
    ...styles,
    color: data.color,
    ':hover': {
      backgroundColor: data.color,
      color: 'white',
    },
  }),
};

interface TargetsSectionProps {
  onUpdate: (data: {
    target_pages: string[];
    target_countries: string[];
    target_devices: string[];
    target_user_groups: string[];
    target_login_status?: string[];
  }) => void;
  defaultPages: string[];
  defaultCountries: string[];
  defaultDevices: string[];
  defaultUserGroups: string[];
  defaultLoginStatus: string[];
}

const TargetsSection: React.FC<TargetsSectionProps> = ({
  onUpdate,
  defaultPages = [],
  defaultCountries = [],
  defaultDevices = [],
  defaultUserGroups = [],
  defaultLoginStatus = [],
}) => {
  const mapDefaults = (options: OptionType[], defaults: string[]): OptionType[] =>
    defaults?.includes('*')
      ? [options?.find((opt) => opt?.value === '*')!]
      : options?.filter((opt) => defaults?.includes(opt?.value));

  const [selectedPages, setSelectedPages] = useState(mapDefaults(pageOptions, defaultPages));
  const [selectedCountries, setSelectedCountries] = useState(mapDefaults(countryOptions, defaultCountries));
  const [selectedDevices, setSelectedDevices] = useState(mapDefaults(deviceOptions, defaultDevices));
  const [selectedUserGroups, setSelectedUserGroups] = useState(mapDefaults(userGroupOptions, defaultUserGroups));
  const [selectedLoginStatus, setSelectedLoginStatus] = useState(mapDefaults(loginOptions, defaultLoginStatus));

  const handleMultiChange = (
    selected: OptionType[],
    setSelected: (val: OptionType[]) => void,
    allOption: OptionType
  ) => {
    if (selected.some((opt) => opt.value === allOption.value)) {
      setSelected([allOption]);
    } else {
      setSelected(selected.filter((opt) => opt.value !== allOption.value));
    }
  };

  const extractValues = (selected: OptionType[]): string[] =>
    selected.some((opt) => opt.value === '*') ? ['*'] : selected.map((s) => s.value);

  const currentPages = useMemo(() => extractValues(selectedPages), [selectedPages]);
  const currentCountries = useMemo(() => extractValues(selectedCountries), [selectedCountries]);
  const currentDevices = useMemo(() => extractValues(selectedDevices), [selectedDevices]);
  const currentUserGroups = useMemo(() => extractValues(selectedUserGroups), [selectedUserGroups]);
  const currentLoginStatus = useMemo(() => extractValues(selectedLoginStatus), [selectedLoginStatus]);

  const isDisabled = useMemo(
    () =>
      _isEqual(currentPages, defaultPages) &&
      _isEqual(currentCountries, defaultCountries) &&
      _isEqual(currentDevices, defaultDevices) &&
      _isEqual(currentUserGroups, defaultUserGroups) &&
      _isEqual(currentLoginStatus, defaultLoginStatus),
    [currentPages, currentCountries, currentDevices, currentUserGroups, currentLoginStatus, defaultPages, defaultCountries, defaultDevices, defaultUserGroups, defaultLoginStatus]
  );

  const handleUpdate = () => {
    onUpdate({
      target_pages: currentPages,
      target_countries: currentCountries,
      target_devices: currentDevices,
      target_user_groups: currentUserGroups,
      target_login_status: currentLoginStatus,
    });
  };

  return (
    <div>
      <h2 className="text-lg font-bold mb-2">Targets</h2>

      <label className="block font-medium mb-1">Target Pages</label>
      <Select
        options={pageOptions}
        value={selectedPages}
        styles={customStyles}
        isMulti
        onChange={(v) => handleMultiChange(v as OptionType[], setSelectedPages, pageOptions[0])}
        className="mb-4"
      />

      <label className="block font-medium mb-1">Target Countries</label>
      <Select
        options={countryOptions}
        value={selectedCountries}
        styles={customStyles}
        isMulti
        onChange={(v) => handleMultiChange(v as OptionType[], setSelectedCountries, countryOptions[0])}
        className="mb-4"
      />

      <label className="block font-medium mb-1">Target Devices</label>
      <Select
        options={deviceOptions}
        value={selectedDevices}
        styles={customStyles}
        isMulti
        onChange={(v) => handleMultiChange(v as OptionType[], setSelectedDevices, deviceOptions[0])}
        className="mb-4"
      />

      <label className="block font-medium mb-1">Target User Groups</label>
      <Select
        options={userGroupOptions}
        value={selectedUserGroups}
        styles={customStyles}
        isMulti
        onChange={(v) => handleMultiChange(v as OptionType[], setSelectedUserGroups, userGroupOptions[0])}
        className="mb-4"
      />

      <label className="block font-medium mb-1">Target Login Status</label>
      <Select
        options={loginOptions}
        value={selectedLoginStatus}
        styles={customStyles}
        isMulti
        onChange={(v) => handleMultiChange(v as OptionType[], setSelectedLoginStatus, loginOptions[0])}
        className="mb-4"
      />

      <Button type="primary" onClick={handleUpdate} disabled={isDisabled}>
        Update Targets
      </Button>
    </div>
  );
};

export default TargetsSection;