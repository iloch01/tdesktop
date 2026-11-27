import { memo, useState } from '../../lib/teact/teact';

import { saveApiCredentials, validateApiCredentials } from '../../util/apiCredentials';

import useLang from '../../hooks/useLang';

import Button from '../ui/Button';
import InputText from '../ui/InputText';

import './Auth.scss';

const API_DEVELOPMENT_URL = 'https://my.telegram.org/apps';

// Shown before startup when the build carries no API credentials
const ApiCredentialsSetup = () => {
  const lang = useLang();

  const [apiId, setApiId] = useState('');
  const [apiHash, setApiHash] = useState('');
  const [hasError, setHasError] = useState(false);

  function handleApiIdChange(e: React.ChangeEvent<HTMLInputElement>) {
    setApiId(e.target.value.trim());
    setHasError(false);
  }

  function handleApiHashChange(e: React.ChangeEvent<HTMLInputElement>) {
    setApiHash(e.target.value.trim());
    setHasError(false);
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const parsedApiId = Number(apiId);
    if (!validateApiCredentials(parsedApiId, apiHash)) {
      setHasError(true);
      return;
    }

    saveApiCredentials({ apiId: parsedApiId, apiHash });
    window.location.reload();
  }

  return (
    <div id="auth-registration-form" className="custom-scroll">
      <div className="auth-form">
        <form action="" method="post" onSubmit={handleSubmit}>
          <div id="logo" />
          <h1>{lang('ApiSetupTitle')}</h1>
          <p className="note">
            {lang('ApiSetupDescription', {
              link: <a href={API_DEVELOPMENT_URL} target="_blank" rel="noreferrer">my.telegram.org</a>,
            }, { withNodes: true })}
          </p>
          <InputText
            id="api-setup-id"
            label="api_id"
            inputMode="numeric"
            value={apiId}
            error={hasError ? lang('ApiSetupInvalid') : undefined}
            onChange={handleApiIdChange}
          />
          <InputText
            id="api-setup-hash"
            label="api_hash"
            value={apiHash}
            onChange={handleApiHashChange}
          />
          <Button type="submit" disabled={!apiId || !apiHash}>{lang('Next')}</Button>
        </form>
      </div>
    </div>
  );
};

export default memo(ApiCredentialsSetup);
