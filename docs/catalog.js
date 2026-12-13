// API member names from @minecraft/server 2.12.0. Argument defaults are editable examples.
const apiCatalog = {
  "WorldAfterEvents": {
    "blockContainerClosed": [],
    "blockContainerOpened": [],
    "blockExplode": [],
    "buttonPush": [],
    "dataDrivenEntityTrigger": [],
    "effectAdd": [],
    "entityContainerClosed": [],
    "entityContainerOpened": [],
    "entityDie": [],
    "entityHeal": [],
    "entityHealthChanged": [],
    "entityHitBlock": [],
    "entityHitEntity": [],
    "entityHurt": [],
    "entityItemDrop": [],
    "entityItemPickup": [],
    "entityLoad": [],
    "entityRemove": [],
    "entitySpawn": [],
    "entityStartSneaking": [],
    "entityStopSneaking": [],
    "entityTamed": [],
    "entityUpgrade": [],
    "explosion": [],
    "gameRuleChange": [],
    "itemCompleteUse": [],
    "itemReleaseUse": [],
    "itemStartUse": [],
    "itemStartUseOn": [],
    "itemStopUse": [],
    "itemStopUseOn": [],
    "itemUse": [],
    "leverAction": [],
    "pistonActivate": [],
    "playerBreakBlock": [],
    "playerButtonInput": [],
    "playerCancelBreakingBlock": [],
    "playerCraftRecipe": [],
    "playerCursorItemGrab": [],
    "playerCursorItemRelease": [],
    "playerDimensionChange": [],
    "playerEmote": [],
    "playerGameModeChange": [],
    "playerHotbarSelectedSlotChange": [],
    "playerInputModeChange": [],
    "playerInputPermissionCategoryChange": [],
    "playerInteractWithBlock": [],
    "playerInteractWithEntity": [],
    "playerInventoryItemChange": [],
    "playerJoin": [],
    "playerLeave": [],
    "playerPlaceBlock": [],
    "playerSpawn": [],
    "playerStartBreakingBlock": [],
    "playerSwingStart": [],
    "pressurePlatePop": [],
    "pressurePlatePush": [],
    "projectileHitBlock": [],
    "projectileHitEntity": [],
    "soundCompleted": [],
    "targetBlockHit": [],
    "tripWireTrip": [],
    "weatherChange": [],
    "worldClockOnPaused": [],
    "worldClockOnResumed": [],
    "worldClockOnTimeMarker": [],
    "worldClockOnTimeModified": [],
    "worldLoad": []
  },
  "WorldBeforeEvents": {
    "effectAdd": [],
    "entityHeal": [],
    "entityHurt": [],
    "entityItemPickup": [],
    "entityRemove": [],
    "entityTamed": [],
    "explosion": [],
    "itemUse": [],
    "playerBreakBlock": [],
    "playerGameModeChange": [],
    "playerInteractWithBlock": [],
    "playerInteractWithEntity": [],
    "playerLeave": [],
    "weatherChange": [],
    "worldClockOnRestart": []
  },
  "SystemAfterEvents": {
    "scriptEventReceive": []
  },
  "SystemBeforeEvents": {
    "shutdown": [],
    "startup": []
  },
  "World": {
    "clearDynamicProperties": [],
    "getAbsoluteTime": [],
    "getAimAssist": [],
    "getAllPlayers": [],
    "getClock": [
      "\"name\""
    ],
    "getDay": [],
    "getDefaultSpawnLocation": [],
    "getDifficulty": [],
    "getDimension": [
      "\"overworld\""
    ],
    "getDynamicProperty": [
      "\"identifier\""
    ],
    "getDynamicPropertyIds": [],
    "getDynamicPropertyTotalByteCount": [],
    "getEntity": [
      "\"id\""
    ],
    "getLootTableManager": [],
    "getMoonPhase": [],
    "getPackSettings": [],
    "getPlayers": [],
    "getTimeOfDay": [],
    "playMusic": [
      "\"trackId\""
    ],
    "queueMusic": [
      "\"trackId\""
    ],
    "sendMessage": [
      "\"message\""
    ],
    "setAbsoluteTime": [
      "1"
    ],
    "setDefaultSpawnLocation": [
      "{x: 0, y: 64, z: 0}"
    ],
    "setDifficulty": [
      "difficulty"
    ],
    "setDynamicProperties": [
      "\"values\""
    ],
    "setDynamicProperty": [
      "\"identifier\""
    ],
    "setTimeOfDay": [
      "1"
    ],
    "stopMusic": []
  },
  "System": {
    "clearJob": [
      "1"
    ],
    "clearRun": [
      "1"
    ],
    "run": [
      "() => {}"
    ],
    "runInterval": [
      "() => {}"
    ],
    "runJob": [
      "generator"
    ],
    "runTimeout": [
      "() => {}"
    ],
    "sendScriptEvent": [
      "\"id\"",
      "\"message\""
    ],
    "waitTicks": [
      "1"
    ]
  },
  "Dimension": {
    "calculateClosestBiomeFromSeed": [
      "{x: 0, y: 64, z: 0}",
      "\"biomeToFind\""
    ],
    "cloneBlocks": [
      "{x: 0, y: 64, z: 0}",
      "{x: 0, y: 64, z: 0}",
      "{x: 0, y: 64, z: 0}",
      "cloneMode"
    ],
    "containsBiomes": [
      "volume",
      "biomeFilter",
      "true"
    ],
    "containsBlock": [
      "volume",
      "filter"
    ],
    "createExplosion": [
      "{x: 0, y: 64, z: 0}",
      "1"
    ],
    "fillBlocks": [
      "volume",
      "\"block\""
    ],
    "getBiome": [
      "{x: 0, y: 64, z: 0}"
    ],
    "getBlock": [
      "{x: 0, y: 64, z: 0}"
    ],
    "getBlockAbove": [
      "{x: 0, y: 64, z: 0}"
    ],
    "getBlockBelow": [
      "{x: 0, y: 64, z: 0}"
    ],
    "getBlockFromRay": [
      "{x: 0, y: 64, z: 0}",
      "{x: 0, y: 64, z: 0}"
    ],
    "getBlocks": [
      "volume",
      "options"
    ],
    "getEntities": [],
    "getEntitiesAtBlockLocation": [
      "{x: 0, y: 64, z: 0}"
    ],
    "getEntitiesFromRay": [
      "{x: 0, y: 64, z: 0}",
      "{x: 0, y: 64, z: 0}"
    ],
    "getLightLevel": [
      "{x: 0, y: 64, z: 0}"
    ],
    "getPlayers": [],
    "getSkyLightLevel": [
      "{x: 0, y: 64, z: 0}"
    ],
    "getTopmostBlock": [
      "locationXZ"
    ],
    "isChunkLoaded": [
      "{x: 0, y: 64, z: 0}"
    ],
    "placeFeature": [
      "\"featureName\"",
      "{x: 0, y: 64, z: 0}"
    ],
    "placeFeatureRule": [
      "\"featureRuleName\"",
      "{x: 0, y: 64, z: 0}"
    ],
    "playSound": [
      "\"soundId\"",
      "{x: 0, y: 64, z: 0}"
    ],
    "runCommand": [
      "\"say Hello\""
    ],
    "setBlockPermutation": [
      "{x: 0, y: 64, z: 0}",
      "permutation"
    ],
    "setBlockType": [
      "{x: 0, y: 64, z: 0}",
      "\"blockType\""
    ],
    "setWeather": [
      "weatherType"
    ],
    "spawnEntity": [
      "\"identifier\"",
      "{x: 0, y: 64, z: 0}"
    ],
    "spawnItem": [
      "itemStack",
      "{x: 0, y: 64, z: 0}"
    ],
    "spawnParticle": [
      "\"effectName\"",
      "{x: 0, y: 64, z: 0}"
    ],
    "spawnXp": [
      "{x: 0, y: 64, z: 0}",
      "1"
    ]
  },
  "Entity": {
    "addEffect": [
      "\"effectType\"",
      "1"
    ],
    "addItem": [
      "itemStack"
    ],
    "addTag": [
      "\"tag\""
    ],
    "applyDamage": [
      "1"
    ],
    "applyImpulse": [
      "{x: 0, y: 64, z: 0}"
    ],
    "applyKnockback": [
      "horizontalForce",
      "1"
    ],
    "clearDynamicProperties": [],
    "clearVelocity": [],
    "extinguishFire": [],
    "getAABB": [],
    "getAllBlocksStandingOn": [],
    "getBlockFromViewDirection": [],
    "getBlockStandingOn": [],
    "getComponents": [],
    "getDynamicProperty": [
      "\"identifier\""
    ],
    "getDynamicPropertyIds": [],
    "getDynamicPropertyTotalByteCount": [],
    "getEffect": [
      "\"effectType\""
    ],
    "getEffects": [],
    "getEntitiesFromViewDirection": [],
    "getHeadLocation": [],
    "getProperty": [
      "\"identifier\""
    ],
    "getRotation": [],
    "getTags": [],
    "getVelocity": [],
    "getViewDirection": [],
    "hasComponent": [
      "\"componentId\""
    ],
    "hasTag": [
      "\"tag\""
    ],
    "kill": [],
    "lookAt": [
      "{x: 0, y: 64, z: 0}"
    ],
    "matches": [
      "options"
    ],
    "playAnimation": [
      "\"animationName\""
    ],
    "remove": [],
    "removeEffect": [
      "\"effectType\""
    ],
    "removeTag": [
      "\"tag\""
    ],
    "resetProperty": [
      "\"identifier\""
    ],
    "runCommand": [
      "\"say Hello\""
    ],
    "setDynamicProperties": [
      "\"values\""
    ],
    "setDynamicProperty": [
      "\"identifier\""
    ],
    "setOnFire": [
      "1"
    ],
    "setProperty": [
      "\"identifier\"",
      "true"
    ],
    "setRotation": [
      "rotation"
    ],
    "teleport": [
      "{x: 0, y: 64, z: 0}"
    ],
    "triggerEvent": [
      "\"eventName\""
    ],
    "tryTeleport": [
      "{x: 0, y: 64, z: 0}"
    ]
  },
  "Player": {
    "addExperience": [
      "1"
    ],
    "addLevels": [
      "1"
    ],
    "clearPropertyOverridesForEntity": [
      "\"targetEntity\""
    ],
    "getAimAssist": [],
    "getControlScheme": [],
    "getGameMode": [],
    "getItemCooldown": [
      "\"cooldownCategory\""
    ],
    "getSpawnPoint": [],
    "getTotalXp": [],
    "playMusic": [
      "\"trackId\""
    ],
    "playSound": [
      "\"soundId\""
    ],
    "queueMusic": [
      "\"trackId\""
    ],
    "removePropertyOverrideForEntity": [
      "targetEntity",
      "\"identifier\""
    ],
    "resetLevel": [],
    "sendMessage": [
      "\"message\""
    ],
    "setControlScheme": [],
    "setGameMode": [],
    "setPropertyOverrideForEntity": [
      "targetEntity",
      "\"identifier\"",
      "true"
    ],
    "setSpawnPoint": [],
    "spawnParticle": [
      "\"effectName\"",
      "{x: 0, y: 64, z: 0}"
    ],
    "startItemCooldown": [
      "\"cooldownCategory\"",
      "1"
    ],
    "stopMusic": []
  }
};
