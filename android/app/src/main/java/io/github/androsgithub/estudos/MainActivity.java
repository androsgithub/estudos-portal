package io.github.androsgithub.estudos;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    public void onCreate(Bundle savedInstanceState) {
        // Plugins do próprio app: atualização sem loja e cor das barras do sistema.
        registerPlugin(UpdaterPlugin.class);
        registerPlugin(BarsPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
